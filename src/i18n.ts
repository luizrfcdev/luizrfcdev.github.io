export const locales = ['en', 'pt', 'ko'] as const;
export type Locale = (typeof locales)[number];
export type Text = Record<Locale, string>;
export type TextList = Record<Locale, string[]>;

export const defaultLocale: Locale = 'en';
export const localeLabels: Text = { en: 'EN', pt: 'PT', ko: '한국어' };
export const htmlLang: Text = { en: 'en', pt: 'pt-BR', ko: 'ko' };

export const localePath = (lang: Locale) => (lang === defaultLocale ? '/' : `/${lang}/`);
