import { NextRequest, NextResponse } from "next/server";

// Forwards /api/auth/* to the Better Auth server defined by
// NEXT_PUBLIC_AUTH_URL, preserving body, query, and cookies. Strips the
// upstream `Domain` attribute from Set-Cookie so cookies are stored
// same-origin (localhost / your own domain) and travel with normal requests
// regardless of SameSite=Lax.

const AUTH_URL = process.env.NEXT_PUBLIC_AUTH_URL;

const HOP_BY_HOP = new Set([
  "connection",
  "keep-alive",
  "proxy-authenticate",
  "proxy-authorization",
  "te",
  "trailers",
  "transfer-encoding",
  "upgrade",
  "content-length",
  "host",
]);

function buildTargetUrl(req: NextRequest, segments: string[]) {
  const path = segments.join("/");
  const search = req.nextUrl.search;
  return `${AUTH_URL}/auth/${path}${search}`;
}

function forwardRequestHeaders(req: NextRequest) {
  const headers = new Headers();
  req.headers.forEach((value, key) => {
    if (!HOP_BY_HOP.has(key.toLowerCase())) headers.set(key, value);
  });
  // Make sure upstream sees the right Host/Origin
  headers.delete("host");
  return headers;
}

// Strip Domain= attribute so cookies are scoped to our own origin instead of
// api.instadost.com. The session_token cookie keeps SameSite/Secure/HttpOnly
// from the upstream — we only remove the cross-domain scoping.
function rewriteSetCookieHeaders(setCookieValues: string[]) {
  return setCookieValues.map((cookie) =>
    cookie.replace(/;\s*Domain=[^;]+/i, "")
  );
}

async function proxy(req: NextRequest, segments: string[]) {
  const target = buildTargetUrl(req, segments);

  const init: RequestInit = {
    method: req.method,
    headers: forwardRequestHeaders(req),
    redirect: "manual",
    // duplex required for streamed bodies on Node >= 18
    // @ts-expect-error duplex is part of the fetch RequestInit spec
    duplex: "half",
  };

  if (req.method !== "GET" && req.method !== "HEAD") {
    init.body = req.body;
  }

  const upstream = await fetch(target, init);

  // Collect response headers, rewriting Set-Cookie
  const resHeaders = new Headers();
  upstream.headers.forEach((value, key) => {
    if (HOP_BY_HOP.has(key.toLowerCase())) return;
    if (key.toLowerCase() === "set-cookie") return; // handled below
    resHeaders.set(key, value);
  });

  // Next.js fetch exposes multiple Set-Cookie headers via .getSetCookie()
  // (Node >= 19.7 / Next 14)
  const setCookies =
    typeof (upstream.headers as any).getSetCookie === "function"
      ? (upstream.headers as any).getSetCookie() as string[]
      : upstream.headers.get("set-cookie")
      ? [upstream.headers.get("set-cookie") as string]
      : [];

  const rewritten = rewriteSetCookieHeaders(setCookies);
  rewritten.forEach((c) => resHeaders.append("set-cookie", c));

  const body = upstream.body;
  return new NextResponse(body, {
    status: upstream.status,
    statusText: upstream.statusText,
    headers: resHeaders,
  });
}

type Ctx = { params: { all: string[] } };

export const GET = (req: NextRequest, ctx: Ctx) =>
  proxy(req, ctx.params.all ?? []);
export const POST = (req: NextRequest, ctx: Ctx) =>
  proxy(req, ctx.params.all ?? []);
export const PUT = (req: NextRequest, ctx: Ctx) =>
  proxy(req, ctx.params.all ?? []);
export const PATCH = (req: NextRequest, ctx: Ctx) =>
  proxy(req, ctx.params.all ?? []);
export const DELETE = (req: NextRequest, ctx: Ctx) =>
  proxy(req, ctx.params.all ?? []);
export const OPTIONS = (req: NextRequest, ctx: Ctx) =>
  proxy(req, ctx.params.all ?? []);

export const dynamic = "force-dynamic";
