export default function imageLoader({ src }: { src: string }): string {
  if (src.startsWith("http://") || src.startsWith("https://")) return src;
  if (src.startsWith("/vendor-signup/")) return src; // this is for the local images
  if (src.startsWith("/")) return `${process.env.NEXT_PUBLIC_ASSETS_URL}${src}`;
  return `${process.env.NEXT_PUBLIC_ASSETS_URL}/${src}`;
}
