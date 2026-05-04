// Minimal ComfyUI client. Submits an SDXL txt2img workflow, polls /history,
// downloads the resulting image to disk.
//
// Defaults to JuggernautXL_Ragnarok at 1216x832 (orbital framing).

import { mkdir, writeFile } from "node:fs/promises";
import { dirname } from "node:path";
import { randomUUID } from "node:crypto";

const COMFY_URL = process.env.COMFY_URL || "http://127.0.0.1:8188";
const DEFAULT_CKPT = process.env.COMFY_CKPT || "JuggernautXL_Ragnarok.safetensors";

function buildWorkflow({ prompt, negative, seed, ckpt, width, height, steps, cfg }) {
  // Standard SDXL graph: CheckpointLoaderSimple → CLIPTextEncode×2 → KSampler →
  // VAEDecode → SaveImage. Node IDs are arbitrary but referenced by string.
  return {
    "1": { class_type: "CheckpointLoaderSimple", inputs: { ckpt_name: ckpt } },
    "2": { class_type: "CLIPTextEncode", inputs: { text: prompt, clip: ["1", 1] } },
    "3": { class_type: "CLIPTextEncode", inputs: { text: negative, clip: ["1", 1] } },
    "4": { class_type: "EmptyLatentImage", inputs: { width, height, batch_size: 1 } },
    "5": {
      class_type: "KSampler",
      inputs: {
        seed,
        steps,
        cfg,
        sampler_name: "dpmpp_2m",
        scheduler: "karras",
        denoise: 1.0,
        model: ["1", 0],
        positive: ["2", 0],
        negative: ["3", 0],
        latent_image: ["4", 0],
      },
    },
    "6": { class_type: "VAEDecode", inputs: { samples: ["5", 0], vae: ["1", 2] } },
    "7": { class_type: "SaveImage", inputs: { filename_prefix: "dual-emergence", images: ["6", 0] } },
  };
}

async function postJSON(path, body) {
  const res = await fetch(`${COMFY_URL}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error(`POST ${path} → ${res.status}: ${await res.text()}`);
  return res.json();
}

async function getJSON(path) {
  const res = await fetch(`${COMFY_URL}${path}`);
  if (!res.ok) throw new Error(`GET ${path} → ${res.status}`);
  return res.json();
}

async function getBytes(path) {
  const res = await fetch(`${COMFY_URL}${path}`);
  if (!res.ok) throw new Error(`GET ${path} → ${res.status}`);
  return Buffer.from(await res.arrayBuffer());
}

export async function ping() {
  const res = await fetch(`${COMFY_URL}/system_stats`);
  return res.ok;
}

export async function generate({
  prompt,
  negative = "text, watermark, signature, logo, label, diagram, blurry, low quality, deformed, cartoon, illustration, multiple planets, two planets, planet within planet, sphere in foreground, nested orbs, spherical inset, moon in frame, second moon, satellite in frame, ringed planet, planet rising over horizon, planet-on-planet, orb floating, fisheye distortion, vignette, human, humanoid, person, people, anthropomorphic, fish, lobster, crab, shrimp, dolphin, whale, octopus, beetle, ant, spider, dinosaur, dragon, mermaid, knight, soldier, warrior, samurai, viking, native american, mesopotamian, egyptian, hieroglyph, cuneiform, sanskrit, chinese character, japanese kanji, latin alphabet, greek letter, runic, medieval, renaissance, gothic cathedral, pyramid, ziggurat, parthenon, temple, mosque, statue of buddha, religious icon, totem, mask, face, eyes, mouth, tongue, teeth, smile, hands, fingers, feet, hooves, fur, hair, scales of a fish, gills",
  seed = Math.floor(Math.random() * 2 ** 31),
  ckpt = DEFAULT_CKPT,
  width = 1216,
  height = 832,
  steps = 28,
  cfg = 6.5,
  outputPath,
  pollIntervalMs = 1500,
  timeoutMs = 600_000,
}) {
  if (!outputPath) throw new Error("generate() needs outputPath");
  await mkdir(dirname(outputPath), { recursive: true });

  const workflow = buildWorkflow({ prompt, negative, seed, ckpt, width, height, steps, cfg });
  const clientId = randomUUID();
  const queue = await postJSON("/prompt", { prompt: workflow, client_id: clientId });
  const promptId = queue.prompt_id;
  if (!promptId) throw new Error(`no prompt_id in queue response: ${JSON.stringify(queue)}`);

  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    const hist = await getJSON(`/history/${promptId}`);
    const entry = hist[promptId];
    if (entry && entry.outputs) {
      const outputs = entry.outputs;
      // find first SaveImage node output
      for (const nodeId of Object.keys(outputs)) {
        const imgs = outputs[nodeId].images;
        if (imgs && imgs.length) {
          const img = imgs[0];
          const url = `/view?filename=${encodeURIComponent(img.filename)}&type=${encodeURIComponent(img.type)}&subfolder=${encodeURIComponent(img.subfolder || "")}`;
          const bytes = await getBytes(url);
          await writeFile(outputPath, bytes);
          return { outputPath, seed, prompt, comfyFilename: img.filename };
        }
      }
    }
    await new Promise((r) => setTimeout(r, pollIntervalMs));
  }
  throw new Error(`ComfyUI render timed out after ${timeoutMs}ms`);
}
