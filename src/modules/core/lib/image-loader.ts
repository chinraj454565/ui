export interface ImageLoaderProps {
  src: string;
  width: number;
  quality?: number;
  height?: number;
  fit?: "fill" | "inside" | "outside" | "cover" | "contain";
  a?:
    | "center"
    | "top"
    | "right"
    | "bottom"
    | "left"
    | "top-left"
    | "top-right"
    | "bottom-left"
    | "bottom-right"
    | "focal"
    | "entropy"
    | "attention";
  blur?: number;
  output?: "webp" | "jpeg" | "png" | "json" | "gif" | "tiff";
}

const hash_version = process.env.NEXT_PUBLIC_HASH_VERSION;

export function wsrvLoader({
  src,
  width,
  quality,
  height,
  fit,
  a,
  blur,
  output,
}: ImageLoaderProps) {
  return src;
  // const isGif = src.toLowerCase().endsWith(".gif");

  // if (isGif) {
  //   const url = "//wsrv.nl";
  //   const params = new URLSearchParams();
  //   params.set("url", src);
  //   params.set("v", hash_version || "1");
  //   params.set("output", "gif");
  //   return `${url}?${params.toString()}`;
  // }

  // const url = "//wsrv.nl";
  // const params = new URLSearchParams();
  // params.set("url", src);
  // params.set("width", width.toString());
  // params.set("quality", (quality || 100).toString());
  // params.set("v", hash_version || "1");

  // height && params.set("height", height.toString());
  // fit && params.set("fit", fit);
  // a && params.set("a", a);
  // blur && params.set("blur", blur.toString());
  // params.set("output", output || "webp");

  // return `${url}?${params.toString()}`;
}
