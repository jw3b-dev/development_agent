/**
 * ai-worker.js
 * Reference implementation for Chapter 15: Cloudflare AI
 */

export default {
    async fetch(request, env) {
        // 1. CORS & Security Check
        if (request.method === "OPTIONS") {
            return new Response(null, {
                headers: {
                    "Access-Control-Allow-Origin": "https://jw3b.dev", // Production Only
                    "Access-Control-Allow-Methods": "POST, OPTIONS",
                    "Access-Control-Allow-Headers": "Content-Type",
                },
            });
        }

        const { prompt } = await request.json();

        // 2. AI Inference with Streaming
        const response = await env.AI.run("@cf/meta/llama-3-8b-instruct", {
            prompt: prompt,
            stream: true, // Enable Chunked Transfer
        });

        // 3. Return ReadableStream
        return new Response(response, {
            headers: {
                "content-type": "text/event-stream",
                "Access-Control-Allow-Origin": "https://jw3b.dev",
            },
        });
    },
};
