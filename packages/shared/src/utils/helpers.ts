// ============================================
// CodePRO RP System - Shared Helpers
// ============================================


// ---- Slovenské mená pre generátor ----
const FIRST_NAMES_MALE = [
  'Ján', 'Peter', 'Martin', 'Tomáš', 'Michal', 'Lukáš', 'Marek', 'Jakub',
  'Adam', 'Matej', 'Filip', 'Samuel', 'Daniel', 'Šimon', 'Dominik', 'Patrik',
  'Richard', 'Andrej', 'Erik', 'Dávid', 'Róbert', 'Vladimír', 'Juraj', 'Pavol',
];

const FIRST_NAMES_FEMALE = [
  'Mária', 'Anna', 'Eva', 'Katarína', 'Jana', 'Zuzana', 'Monika', 'Petra',
  'Lucia', 'Martina', 'Simona', 'Barbora', 'Natália', 'Veronika', 'Lenka', 'Ivana',
  'Michaela', 'Kristína', 'Nikola', 'Dominika', 'Alexandra', 'Soňa', 'Diana', 'Laura',
];

const LAST_NAMES = [
  'Horváth', 'Kováč', 'Varga', 'Tóth', 'Nagy', 'Baláž', 'Molnár', 'Szabó',
  'Novák', 'Černý', 'Kráľ', 'Polák', 'Hudák', 'Lukáč', 'Mészáros', 'Baran',
  'Šimko', 'Kučera', 'Ondrejka', 'Valent', 'Gajdoš', 'Sedlák', 'Blaho', 'Rusnák',
  'Majer', 'Kollár', 'Haluška', 'Jančo', 'Kováčik', 'Straka', 'Oravec', 'Dudáš',
];

/**
 * Vygeneruje náhodné meno (slovenské)
 */
export function generateRandomName(): { firstName: string; lastName: string } {
  const isMale = Math.random() > 0.5;
  const firstNames = isMale ? FIRST_NAMES_MALE : FIRST_NAMES_FEMALE;
  const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
  const lastName = LAST_NAMES[Math.floor(Math.random() * LAST_NAMES.length)];
  return { firstName, lastName };
}

/**
 * Vygeneruje náhodný dátum narodenia (18-65 rokov)
 */
export function generateRandomDateOfBirth(): string {
  const now = new Date();
  const minAge = 18;
  const maxAge = 65;
  const age = Math.floor(Math.random() * (maxAge - minAge + 1)) + minAge;
  const year = now.getFullYear() - age;
  const month = Math.floor(Math.random() * 12) + 1;
  const day = Math.floor(Math.random() * 28) + 1;
  return `${day.toString().padStart(2, '0')}.${month.toString().padStart(2, '0')}.${year}`;
}

/**
 * Vygeneruje IBAN číslo účtu (SK formát)
 */
export function generateIBAN(): string {
  const bankCode = '0900'; // Slovenská sporiteľňa formát
  const accountNumber = Array.from({ length: 10 }, () => Math.floor(Math.random() * 10)).join('');
  return `SK${Math.floor(Math.random() * 90 + 10)}${bankCode}0000${accountNumber}`;
}

/**
 * Vygeneruje ID faktúry
 */
export function generateInvoiceId(): string {
  const num = Math.floor(Math.random() * 999999).toString().padStart(6, '0');
  return `INV-${num}`;
}

/**
 * Vygeneruje unikátne ID
 */
export function generateId(): string {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === 'x' ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

/**
 * Formátuje číslo ako menu (€)
 */
export function formatCurrency(amount: number): string {
  return `${amount.toLocaleString('sk-SK', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}€`;
}

/**
 * Formátuje dátum
 */
export function formatDate(date: Date): string {
  return new Date(date).toLocaleDateString('sk-SK', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

/**
 * Skráti text na maximálnu dĺžku
 */
export function truncate(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength - 3) + '...';
}

/**
 * Vygeneruje náhodné telefónne číslo (SK formát)
 */
export function generatePhoneNumber(): string {
  const prefixes = ['0900', '0901', '0902', '0903', '0910', '0911', '0915', '0917', '0918', '0919', '0940', '0944', '0948', '0949', '0950', '0951'];
  const prefix = prefixes[Math.floor(Math.random() * prefixes.length)];
  const number = Array.from({ length: 6 }, () => Math.floor(Math.random() * 10)).join('');
  return `+421 ${prefix.substring(1)} ${number.substring(0, 3)} ${number.substring(3)}`;
}

/**
 * Vygeneruje náhodný email
 */
export function generateEmail(firstName: string, lastName: string): string {
  const domains = ['gmail.com', 'outlook.sk', 'azet.sk', 'centrum.sk', 'post.sk'];
  const domain = domains[Math.floor(Math.random() * domains.length)];
  const normalized = `${firstName.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')}.${lastName.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')}`;
  const num = Math.floor(Math.random() * 100);
  return `${normalized}${num}@${domain}`;
}

// ---- Default ceny ----
export const DEFAULT_PRICES = {
  drivingLicense: {
    B_B1_BE: 2000,
    C1_C1E_C_CE: 2000,
    D1_D1E_D_DE: 2100,
    T: 1800,
  },
  weaponPermit: {
    A: 950,
    B: 1200,
    C: 1200,
    D: 1500,
  },
  psychotesty: 200,
  electricityPerKwh: 1,
  fuel: {
    SHELL_V_POWER_NITRO_BENZIN: 1.59,
    SHELL_V_POWER_NITRO_DIESEL: 1.54,
    SHELL_FUELSAVE_NATURAL_95: 1.51,
    SHELL_FUELSAVE_DIESEL: 1.10,
    EV_CHARGING: 0.5,
  },
  water: {
    PITNA_M3_S_DPH: 8.2,
    PITNA_M3_BEZ_DPH: 6.8,
    PITNA_LITER_S_DPH: 0.0193,
    PITNA_LITER_BEZ_DPH: 0.0157,
    ODPADOVA_M3_S_DPH: 8.2,
    ODPADOVA_M3_BEZ_DPH: 6.8,
    ODPADOVA_LITER_S_DPH: 0.0196,
    ODPADOVA_LITER_BEZ_DPH: 0.0159,
  },
};
