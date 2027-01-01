# LeafWise Crop Care

A small public-facing crop-health helper built with HTML, CSS, browser JavaScript, Netlify Functions, and Netlify Blobs. It includes a demo mode so the complete interface can be tried before connecting an AI provider.

## Run locally

1. Install Node.js (LTS).
2. Open this folder in a terminal and run `npm install`.
3. Run `npm run dev` and open the local address printed by Netlify CLI.

Demo mode works without an AI key. It uses the symptom buttons only and clearly says it does not analyze the uploaded photo.

## Enable image-based AI checks

The function currently expects an OpenAI-compatible chat completions endpoint with image input. In your local Netlify environment, set:

```text
AI_API_KEY=your-secret-key
AI_MODEL=gpt-4o-mini
AI_API_URL=https://api.openai.com/v1/chat/completions
```

Use Netlify CLI environment-variable setup or a local `.env` file that is not committed. In Netlify, add these under **Site configuration → Environment variables**, then redeploy. Keep the key out of browser files and source control. The provider/model must support image input and JSON response mode.

## Deploy

Upload this whole `crop-care` folder using Netlify Drop, or connect it to a Git repository. Netlify CLI runs the same functions locally and in deployment. Netlify Blobs stores short field-note records; configure the Netlify site context for local development through Netlify CLI.

## Important limits

- Demo mode is not image recognition and is not an agronomic diagnosis.
- AI results can be wrong. Confirm the cause and any treatment with a local agriculture expert.
- This starter stores crop, region, result, and timestamp in Netlify Blobs. It does not save uploaded photos.
- Add authentication, abuse controls, and retention/deletion settings before broad public use.
