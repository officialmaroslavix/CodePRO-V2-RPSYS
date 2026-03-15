// ============================================
// CodePRO RP System - License Utilities
// ============================================

import { LicenseType, LicenseStatus } from '../enums';
import { ILicense } from '../types';

/** Maximálny počet OP pre BASIC licenciu */
export const BASIC_MAX_ID_CARDS = 25;

/** Cenník licencií */
export const LICENSE_PRICES: Record<LicenseType, { price: number; recurring: boolean; label: string }> = {
  [LicenseType.BASIC]: { price: 0, recurring: false, label: 'Zadarmo' },
  [LicenseType.ZAKLADNY]: { price: 4.99, recurring: true, label: '€4.99/mesiac' },
  [LicenseType.PREMIUM]: { price: 9.99, recurring: true, label: '€9.99/mesiac' },
  [LicenseType.NAVZDY]: { price: 39, recurring: false, label: '€39 jednorazovo' },
};

/** Funkcie dostupné podľa licencie */
export const LICENSE_FEATURES: Record<LicenseType, {
  allRpSystems: boolean;
  allModules: boolean;
  unlimitedIdCards: boolean;
  languageChange: boolean;
  customBotName: boolean;
  customBotAvatar: boolean;
  oneTimePayment: boolean;
}> = {
  [LicenseType.BASIC]: {
    allRpSystems: true,
    allModules: true,
    unlimitedIdCards: false,
    languageChange: false,
    customBotName: false,
    customBotAvatar: false,
    oneTimePayment: false,
  },
  [LicenseType.ZAKLADNY]: {
    allRpSystems: true,
    allModules: true,
    unlimitedIdCards: true,
    languageChange: true,
    customBotName: false,
    customBotAvatar: false,
    oneTimePayment: false,
  },
  [LicenseType.PREMIUM]: {
    allRpSystems: true,
    allModules: true,
    unlimitedIdCards: true,
    languageChange: true,
    customBotName: true,
    customBotAvatar: true,
    oneTimePayment: false,
  },
  [LicenseType.NAVZDY]: {
    allRpSystems: true,
    allModules: true,
    unlimitedIdCards: true,
    languageChange: true,
    customBotName: true,
    customBotAvatar: true,
    oneTimePayment: true,
  },
};

/**
 * Skontroluje, či je licencia aktívna
 */
export function isLicenseActive(license: ILicense): boolean {
  if (license.status !== LicenseStatus.ACTIVE) return false;
  
  // BASIC a NAVZDY nemajú expiráciu
  if (license.type === LicenseType.BASIC || license.type === LicenseType.NAVZDY) {
    return true;
  }
  
  // Mesačné licencie – skontroluj expiráciu
  if (license.expiresAt) {
    return new Date() < new Date(license.expiresAt);
  }
  
  return true;
}

/**
 * Skontroluje, či licencia umožňuje danú funkciu
 */
export function hasFeature(licenseType: LicenseType, feature: keyof typeof LICENSE_FEATURES[LicenseType.BASIC]): boolean {
  return LICENSE_FEATURES[licenseType]?.[feature] ?? false;
}

/**
 * Skontroluje, či server môže vytvoriť ďalší OP (podľa licencie)
 */
export function canCreateIdCard(licenseType: LicenseType, currentCount: number): boolean {
  if (LICENSE_FEATURES[licenseType].unlimitedIdCards) return true;
  return currentCount < BASIC_MAX_ID_CARDS;
}

/**
 * Skontroluje, či licencia umožňuje zmenu jazyka
 * BASIC = iba EN (bot v angličtine), ostatné = SK/EN voľba
 */
export function canChangeLanguage(licenseType: LicenseType): boolean {
  return LICENSE_FEATURES[licenseType].languageChange;
}

/**
 * Skontroluje, či licencia umožňuje vlastného bota
 */
export function canHaveCustomBot(licenseType: LicenseType): boolean {
  return LICENSE_FEATURES[licenseType].customBotName && LICENSE_FEATURES[licenseType].customBotAvatar;
}
