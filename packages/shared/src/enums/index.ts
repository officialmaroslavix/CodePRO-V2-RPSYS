// ============================================
// CodePRO RP System - Shared Enums
// ============================================

/** Typy licencií pre server */
export enum LicenseType {
  BASIC = 'BASIC',           // Zadarmo
  ZAKLADNY = 'ZAKLADNY',     // 4.99€/mes
  PREMIUM = 'PREMIUM',       // 9.99€/mes
  NAVZDY = 'NAVZDY',         // 39€ jednorazovo
}

/** Stav licencie */
export enum LicenseStatus {
  ACTIVE = 'ACTIVE',
  EXPIRED = 'EXPIRED',
  CANCELLED = 'CANCELLED',
}

/** Skupiny vodičského oprávnenia */
export enum DrivingLicenseGroup {
  B_B1_BE = 'B_B1_BE',
  C1_C1E_C_CE = 'C1_C1E_C_CE',
  D1_D1E_D_DE = 'D1_D1E_D_DE',
  T = 'T',
}

/** Typy zbrojných preukazov */
export enum WeaponPermitType {
  A = 'A',  // Nosenie zbrane na ochranu osôb a majetku
  B = 'B',  // Držanie zbrane na výkon zamestnania
  C = 'C',  // Držanie zbrane na športové účely
  D = 'D',  // Držanie zbrane na poľovnícke účely
}

/** Typy palív na čerpacej stanici */
export enum FuelType {
  SHELL_V_POWER_NITRO_BENZIN = 'SHELL_V_POWER_NITRO_BENZIN',
  SHELL_V_POWER_NITRO_DIESEL = 'SHELL_V_POWER_NITRO_DIESEL',
  SHELL_FUELSAVE_NATURAL_95 = 'SHELL_FUELSAVE_NATURAL_95',
  SHELL_FUELSAVE_DIESEL = 'SHELL_FUELSAVE_DIESEL',
  EV_CHARGING = 'EV_CHARGING',
}

/** Typy vody */
export enum WaterType {
  PITNA_M3_S_DPH = 'PITNA_M3_S_DPH',
  PITNA_M3_BEZ_DPH = 'PITNA_M3_BEZ_DPH',
  PITNA_LITER_S_DPH = 'PITNA_LITER_S_DPH',
  PITNA_LITER_BEZ_DPH = 'PITNA_LITER_BEZ_DPH',
  ODPADOVA_M3_S_DPH = 'ODPADOVA_M3_S_DPH',
  ODPADOVA_M3_BEZ_DPH = 'ODPADOVA_M3_BEZ_DPH',
  ODPADOVA_LITER_S_DPH = 'ODPADOVA_LITER_S_DPH',
  ODPADOVA_LITER_BEZ_DPH = 'ODPADOVA_LITER_BEZ_DPH',
}

/** Stav faktúry */
export enum InvoiceStatus {
  PENDING = 'PENDING',
  PAID = 'PAID',
  CANCELLED = 'CANCELLED',
}

/** Stav ticketu */
export enum TicketStatus {
  OPEN = 'OPEN',
  CLOSED = 'CLOSED',
}

/** Stav pokuty */
export enum FineStatus {
  NEZAPLATENA = 'NEZAPLATENA',
  ZAPLATENA = 'ZAPLATENA',
  ZRUSENA = 'ZRUSENA',
}

/** Jazyk servera */
export enum Language {
  SK = 'sk',
  EN = 'en',
}

/** Typ transakcie */
export enum TransactionType {
  DEPOSIT = 'DEPOSIT',
  WITHDRAWAL = 'WITHDRAWAL',
  TRANSFER = 'TRANSFER',
  PAYMENT = 'PAYMENT',
  SALARY = 'SALARY',
  FINE = 'FINE',
  INVOICE = 'INVOICE',
  PURCHASE = 'PURCHASE',
}

/** Typ platby */
export enum PaymentMethod {
  HOTOVOST = 'HOTOVOST',
  KARTA = 'KARTA',
  PREVOD = 'PREVOD',
  APPLE_PAY = 'APPLE_PAY',
  GOOGLE_PAY = 'GOOGLE_PAY',
}
