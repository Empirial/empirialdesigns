// Hugging Face text-to-image — a free/cheap alternative to the OpenRouter
// image path (integrations/openrouter/imageGeneration.js), which stays
// dormant until there's a funded budget. Turned on by setting IMAGE_PROVIDER
// = huggingface in the deployment env (plus HF_TOKEN); index.js's
// generateImage handler picks the active provider from that var and calls
// this module's generateImage() with the same {prompt, aspectRatio}
// contract, and expects the same {buffer, mimeType, costUsd, model} back.
//
// HF's serverless Inference API returns the raw image bytes directly (not
// base64 in JSON like OpenRouter), and a cold model responds 503 with an
// estimated load time — both handled below.
const fetch = require('node-fetch');

// A free HF account's token is enough for the default model here. FLUX.1-schnell
// is a fast, license-permissive text-to-image model that runs on HF's own
// free inference; override with HF_IMAGE_MODEL for a different one (e.g.
// stabilityai/stable-diffusion-xl-base-1.0).
const DEFAULT_MODEL = 'black-forest-labs/FLUX.1-schnell';
const BASE_URL = process.env.HF_IMAGE_URL || 'https://api-inference.huggingface.co/models';

// Same "unset = friendly 501, never a hard crash" contract as the OpenRouter
// module — index.js's generateImage handler checks err.imagesDisabled and
// returns a 501 the UI can show as "not enabled yet".
function assertEnabled() {
  if (!process.env.HF_TOKEN) {
    const err = new Error('Image generation is not enabled yet (no HF_TOKEN configured).');
    err.imagesDisabled = true;
    throw err;
  }
}

// HF's text-to-image endpoints take a bare prompt string in {inputs}, with
// width/height as optional parameters. Map the aspect ratio the caller asks
// for onto a fixed pixel box (FLUX/SDXL both like multiples of 16, ~1MP total).
const ASPECT_DIMENSIONS = {
  '16:9': { width: 1024, height: 576 },
  '4:3': { width: 1024, height: 768 },
  '1:1': { width: 1024, height: 1024 },
  '3:4': { width: 768, height: 1024 },
  '9:16': { width: 576, height: 1024 },
};

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function generateImage({ prompt, aspectRatio = '16:9' }) {
  assertEnabled();

  const model = process.env.HF_IMAGE_MODEL || DEFAULT_MODEL;
  const { width, height } = ASPECT_DIMENSIONS[aspectRatio] || ASPECT_DIMENSIONS['16:9'];
  const url = `${BASE_URL}/${model}`;

  // Up to 3 tries: a model that hasn't been hit recently returns 503 with an
  // estimated_time (seconds) while it spins up. Wait that long (capped) and
  // retry rather than surfacing the cold start to the user.
  const MAX_TRIES = 3;
  let lastError = '';
  for (let attempt = 0; attempt < MAX_TRIES; attempt += 1) {
    const res = await fetch(url, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${process.env.HF_TOKEN}`,
        'Content-Type': 'application/json',
        Accept: 'image/png',
      },
      body: JSON.stringify({
        inputs: prompt,
        parameters: { width, height },
        // Return an error instead of a redirect/HTML page if the model is loading.
        options: { wait_for_model: true, use_cache: false },
      }),
    });

    const contentType = res.headers.get('content-type') || '';

    if (res.ok && contentType.startsWith('image/')) {
      const buffer = Buffer.from(await res.arrayBuffer());
      return {
        buffer,
        mimeType: contentType.split(';')[0].trim() || 'image/png',
        // HF's free inference reports no per-call cost.
        costUsd: undefined,
        model,
      };
    }

    // Anything else is an error body (JSON) — pull the message, honour a
    // cold-start wait, then retry.
    const body = await res.json().catch(() => ({}));
    lastError = body.error || `HTTP ${res.status}`;
    const estimated = typeof body.estimated_time === 'number' ? body.estimated_time : null;
    if (attempt < MAX_TRIES - 1 && (res.status === 503 || estimated)) {
      const wait = Math.min((estimated ? estimated * 1000 : 4000) + 500, 20000);
      console.warn(`HF image model "${model}" loading (${lastError}), retrying in ${wait}ms`);
      await sleep(wait);
      continue;
    }
    break;
  }

  throw new Error(`Hugging Face image generation failed: ${String(lastError).slice(0, 300)}`);
}

module.exports = { generateImage };
