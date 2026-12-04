export const PRINX_VIDEO_ID = 'ankViOsnoA4';
export const PRINX_VIDEO_URL = `https://www.youtube.com/shorts/${PRINX_VIDEO_ID}`;
export const PRINX_VIDEO_TITLE = 'Pneu Prinx x marca tradicional: comparação lado a lado';
export const PRINX_VIDEO_DESCRIPTION = 'Veja os pneus lado a lado neste vídeo curto. Antes de comprar, confira a medida e os índices de carga e velocidade indicados para o seu veículo.';
export const PRINX_BLOG_VIDEO_POSTS = new Set([
  'historia-dos-pneus-do-pneumatico-ao-radial',
  'duvidas-sobre-pneus-quando-trocar-twi-validade-calibragem-rodizio',
  'pneus-em-curitiba-guia-completo-comprar-pneus-novos-com-instalacao',
]);

export function isPrinxBrand(brand: string): boolean {
  return brand.trim().toLowerCase() === 'prinx';
}
