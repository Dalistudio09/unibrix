/** Locales the site can grow into. Only `ru` is shipped; add `kk` / `en` dictionaries later. */
export type Locale = "ru" | "kk" | "en";

export const defaultLocale: Locale = "ru";

export const localeMeta: Record<Locale, { label: string; htmlLang: string }> = {
  ru: { label: "Русский", htmlLang: "ru" },
  kk: { label: "Қазақша", htmlLang: "kk" },
  en: { label: "English", htmlLang: "en" },
};
