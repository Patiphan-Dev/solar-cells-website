/**
 * Image slots. A file at public/media/<id>.webp replaces the drawn fallback
 * at build time. Prompts for each id live in docs/MEDIA-PROMPTS.md.
 */
export const MEDIA_IDS = {
  hero: "hero-rooftop",
  aboutTeam: "about-team",
  projectBangphli: "project-bangphli-5kw",
  projectPakkret: "project-pakkret-3kw",
  projectLamlukka: "project-lamlukka-hybrid",
  projectPrawet: "project-prawet-office-20kw",
  projectBangpakong: "project-bangpakong-factory-150kw",
  projectChonburi: "project-chonburi-shop-10kw",
  projectNongkhae: "project-nongkhae-pump",
  productPanel: "product-panel",
  productInverter: "product-inverter",
  productBattery: "product-battery",
  productMounting: "product-mounting",
  productKit: "product-kit",
  articlePermit: "article-permit",
  articlePanelTypes: "article-panel-types",
  articlePayback: "article-payback",
  articleNetBilling: "article-net-billing",
} as const;

export type MediaId = (typeof MEDIA_IDS)[keyof typeof MEDIA_IDS];
