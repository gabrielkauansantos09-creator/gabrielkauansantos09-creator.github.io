import type { ImageMetadata } from 'astro';
import hero from '../assets/imagens/hero-bancada.jpg';
import tela from '../assets/imagens/troca-tela.jpg';
import tablet from '../assets/imagens/tablet-reparo.jpg';
import diagnostico from '../assets/imagens/diagnostico.jpg';
import bancada from '../assets/imagens/bancada.jpg';

/**
 * Imagens ILUSTRATIVAS (geradas por IA), não fotos da loja.
 * Precisam ser legendadas como "imagem ilustrativa" e trocadas por fotos reais
 * autorizadas antes da publicação — ver content/pendencias.json → "fotos-reais".
 */
export const imagens: Record<string, ImageMetadata> = {
  hero,
  tela,
  tablet,
  diagnostico,
  bancada,
};
