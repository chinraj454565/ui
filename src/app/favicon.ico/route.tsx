// app/favicon.ico/route.ts
import { kyApi } from "@/api/ky-api";
import { NextResponse } from "next/server";

// Example: Load favicon from your DB (base64, buffer, or URL)
async function getFaviconFromDB(): Promise<Buffer | null> {
  // Replace with your database logic:
  // Example: fetching from Prisma or direct SQL
  // return await prisma.settings.findUnique({ select: { favicon: true } });

  // For demo, return a placeholder Buffer
  const storeSettings = await kyApi.storeSetting.storeSettings();
  const favicon = storeSettings.data?.find(
    (setting) => setting.key === "favicon"
  )?.value;

  if (!favicon) {
    return null;
  }

  const fallback = "/favicon.ico";

  if (typeof favicon !== "string" || !favicon) {
    const res = await fetch(fallback);
    return Buffer.from(await res.arrayBuffer());
  }

  try {
    const res = await fetch(favicon);
    if (!res.ok) {
      const fallbackRes = await fetch(fallback);
      return Buffer.from(await fallbackRes.arrayBuffer());
    }
    return Buffer.from(await res.arrayBuffer());
  } catch (error) {
    const fallbackRes = await fetch(fallback);
    return Buffer.from(await fallbackRes.arrayBuffer());
  }
}

export async function GET() {
  const favicon = await getFaviconFromDB();
  if (!favicon) {
    return new NextResponse("Favicon not found", { status: 404 });
  }
  return new NextResponse(new Uint8Array(favicon), {
    headers: {
      "Content-Type": "image/x-icon",
      "Cache-Control": "public, max-age=86400",
    },
  });
}
