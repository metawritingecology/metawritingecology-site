import type { APIRoute } from "astro";
import { env } from "cloudflare:workers";

const assetPath = "/media/fiction/in-transit/in-transit-11-ai.mp4";
const assetBytes = 25_952_124;
const assets = (env as unknown as { ASSETS: { fetch(request: Request): Promise<Response> } }).ASSETS;

function selectRange(header: string, total: number): [number, number] | null {
  const match = /^bytes=(\d{0,16})-(\d{0,16})$/i.exec(header.trim());
  if (!match || (!match[1] && !match[2])) return null;
  const left = match[1] ? Number(match[1]) : undefined;
  const right = match[2] ? Number(match[2]) : undefined;
  if ((left !== undefined && !Number.isSafeInteger(left)) ||
      (right !== undefined && !Number.isSafeInteger(right))) return null;
  if (left === undefined) return right ? [Math.max(0, total - right), total - 1] : null;
  const end = Math.min(right ?? total - 1, total - 1);
  return left <= end ? [left, end] : null;
}

export const GET: APIRoute = async ({ request }) => {
  const assetUrl = new URL(assetPath, request.url);
  const upstream = await assets.fetch(new Request(assetUrl, { method: request.method }));
  if (!upstream.ok) return upstream;

  const headers = new Headers(upstream.headers);
  headers.set("Accept-Ranges", "bytes");
  headers.set("Content-Type", "video/mp4");
  headers.set("X-Content-Type-Options", "nosniff");
  headers.set("Cache-Control", "public, max-age=3600");
  headers.set("X-Robots-Tag", "noindex, nofollow");
  headers.delete("Content-Range");
  if (!headers.has("content-length") && !headers.has("content-encoding")) headers.set("Content-Length", String(assetBytes));

  const range = request.headers.get("range");
  const validator = request.headers.get("if-range");
  const matches = !validator || (validator.startsWith('"') && validator === headers.get("etag")) ||
    validator === headers.get("last-modified");
  if (!range || !matches || request.method === "HEAD" || !upstream.body || headers.has("content-encoding")) {
    return new Response(upstream.body, { status: 200, headers });
  }

  const total = Number(headers.get("content-length") ?? assetBytes);
  if (!Number.isSafeInteger(total) || total <= 0 || total > 25 * 1024 * 1024) {
    return new Response(upstream.body, { status: 200, headers });
  }

  const bounds = selectRange(range, total);
  if (!bounds) {
    await upstream.body.cancel();
    headers.set("Content-Range", `bytes */${total}`);
    headers.set("Content-Length", "0");
    return new Response(null, { status: 416, headers });
  }

  const [start, end] = bounds;
  const reader = upstream.body.getReader();
  let offset = 0;
  const video = new ReadableStream<Uint8Array>({
    async pull(controller) {
      while (offset <= end) {
        const { done, value } = await reader.read();
        if (done) {
          controller.error(new Error("Film asset ended before the requested range"));
          return;
        }
        const from = Math.max(0, start - offset);
        const to = Math.min(value.length, end + 1 - offset);
        offset += value.length;
        if (to > from) controller.enqueue(value.subarray(from, to));
        if (offset > end) {
          controller.close();
          void reader.cancel().catch(() => {});
          return;
        }
        if (to > from) return;
      }
    },
    cancel(reason) {
      return reader.cancel(reason);
    }
  });
  headers.set("Content-Range", `bytes ${start}-${end}/${total}`);
  headers.set("Content-Length", String(end - start + 1));
  return new Response(video, { status: 206, headers });
};

export const HEAD = GET;
