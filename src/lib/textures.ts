import manifest from "../../content/texture-manifest.json";

export interface TextureEntry {
  slug: string;
  title: string;
  series: string;
  use: string;
  mood: string;
  averageColor: string;
  captionPosition: string;
  captionTone: string;
  objectPosition: string;
  alt: string;
  sourceFile: string;
  previewSize: [number, number];
  credit: string;
}

export const textures: TextureEntry[] = manifest.textures as TextureEntry[];

const textureBySlugMap = new Map(textures.map((t) => [t.slug, t]));
const textureByUseMap = new Map(textures.map((t) => [t.use, t]));

export function getTextureBySlug(slug: string): TextureEntry | undefined {
  return textureBySlugMap.get(slug);
}

export function getTextureForUse(use: string): TextureEntry {
  return textureByUseMap.get(use) ?? textures[0];
}

export function getTextureSrcSet(slug: string, format: "avif" | "webp"): string {
  return `/textures/${slug}-360.${format} 360w, /textures/${slug}-540.${format} 540w`;
}

export function getThumbSrcSet(slug: string, format: "avif" | "webp"): string {
  return `/textures/${slug}-144.${format} 144w, /textures/${slug}-360.${format} 360w`;
}
