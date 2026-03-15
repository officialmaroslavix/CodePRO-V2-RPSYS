// ============================================
// CodePRO RP System - i18n Manager
// ============================================

import { sk } from './sk';
import { en } from './en';
import { Language } from '../enums';

export type TranslationKeys = typeof sk;

const translations: Record<Language, TranslationKeys> = {
  [Language.SK]: sk,
  [Language.EN]: en,
};

/**
 * Získa prekladový objekt podľa jazyka
 */
export function getTranslations(lang: Language): TranslationKeys {
  return translations[lang] || translations[Language.EN];
}

/**
 * Nahradí placeholdery v texte ({key}) hodnotami z objektu
 * Napr. t("Cena: {price}€", { price: 100 }) => "Cena: 100€"
 */
export function t(text: string, params?: Record<string, string | number>): string {
  if (!params) return text;
  let result = text;
  for (const [key, value] of Object.entries(params)) {
    result = result.replace(new RegExp(`\\{${key}\\}`, 'g'), String(value));
  }
  return result;
}

export { sk, en };
