/** Тема секции для адаптивного хедера: light = тёмный текст, dark = светлый текст */
export const SECTION_THEMES: Record<string, 'light' | 'dark'> = {
  hero: 'dark',
  about: 'light',
  catalog: 'dark',
  order: 'light',
  process: 'dark',
  footer: 'dark',
}

export type SectionTheme = 'light' | 'dark'

export function getSectionTheme(sectionId: string): SectionTheme {
  return SECTION_THEMES[sectionId] ?? 'dark'
}
