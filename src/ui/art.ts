import labAnthropicDark from '../assets/lab-anthropic-dark.webp';
import labAnthropicLight from '../assets/lab-anthropic-light.webp';
import labChinaDark from '../assets/lab-china-dark.webp';
import labChinaLight from '../assets/lab-china-light.webp';
import labGoogleDark from '../assets/lab-google-dark.webp';
import labGoogleLight from '../assets/lab-google-light.webp';
import labMetaDark from '../assets/lab-meta-dark.webp';
import labMetaLight from '../assets/lab-meta-light.webp';
import labOpenaiDark from '../assets/lab-openai-dark.webp';
import labOpenaiLight from '../assets/lab-openai-light.webp';
import labXaiDark from '../assets/lab-xai-dark.webp';
import labXaiLight from '../assets/lab-xai-light.webp';
import type { VendorId } from '../core/types.ts';
import { el } from './dom.ts';

type Theme = 'dark' | 'light';

const LAB_DARK: Record<VendorId, string> = {
  anthropic: labAnthropicDark,
  openai: labOpenaiDark,
  google: labGoogleDark,
  meta: labMetaDark,
  xai: labXaiDark,
  deepseek: labChinaDark,
  qwen: labChinaDark,
  zhipu: labChinaDark,
  moonshot: labChinaDark,
  minimax: labChinaDark,
};

const LAB_LIGHT: Record<VendorId, string> = {
  anthropic: labAnthropicLight,
  openai: labOpenaiLight,
  google: labGoogleLight,
  meta: labMetaLight,
  xai: labXaiLight,
  deepseek: labChinaLight,
  qwen: labChinaLight,
  zhipu: labChinaLight,
  moonshot: labChinaLight,
  minimax: labChinaLight,
};

export function effectiveTheme(): Theme {
  const override = document.documentElement.dataset.theme;
  if (override === 'dark' || override === 'light') return override;
  return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
}

export function labArtFor(vendorId: VendorId, theme: Theme = effectiveTheme()): string {
  return theme === 'light' ? LAB_LIGHT[vendorId] : LAB_DARK[vendorId];
}

export function labArtImage(
  vendorId: VendorId,
  attributes: Record<string, string | number> = {},
): HTMLImageElement {
  return el('img', {
    width: 1280,
    height: 704,
    loading: 'eager',
    decoding: 'sync',
    ...attributes,
    src: labArtFor(vendorId, effectiveTheme()),
    alt: '',
    'data-art-vendor': vendorId,
  });
}

export function refreshLabArt(root: ParentNode = document): void {
  const theme = effectiveTheme();
  for (const image of root.querySelectorAll<HTMLImageElement>('img[data-art-vendor]')) {
    const vendorId = image.dataset.artVendor as VendorId | undefined;
    if (!vendorId || !(vendorId in LAB_DARK)) continue;
    const next = labArtFor(vendorId, theme);
    if (image.getAttribute('src') !== next) image.src = next;
  }
}
