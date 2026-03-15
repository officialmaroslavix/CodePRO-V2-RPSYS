// ============================================
// CodePRO RP System - Shared Types
// ============================================

import {
  LicenseType,
  LicenseStatus,
  DrivingLicenseGroup,
  WeaponPermitType,
  InvoiceStatus,
  TicketStatus,
  FineStatus,
  Language,
  TransactionType,
  PaymentMethod,
} from '../enums';

// ---- License ----
export interface ILicense {
  serverId: string;
  type: LicenseType;
  status: LicenseStatus;
  activatedAt: Date;
  expiresAt?: Date;       // undefined pre NAVZDY
  customBotToken?: string; // Premium/Navždy
  customBotName?: string;
  customBotAvatar?: string;
}

// ---- Guild Config ----
export interface IGuildConfig {
  serverId: string;
  serverName: string;
  serverIcon?: string;
  language: Language;
  country: string;

  // Kanály
  channels: {
    doklady?: string;
    faktury?: string;
    ticketPanel?: string;
    ticketLog?: string;
    ekonomikaLog?: string;
    reputaciaLog?: string;
    adminLog?: string;
  };

  // Role
  roles: {
    admin?: string;
    support?: string[];
    policia?: string;
    hasici?: string;
    zdravotnici?: string;
  };

  // Moduly – zapnuté/vypnuté
  modules: {
    doklady: boolean;
    ekonomika: boolean;
    banka: boolean;
    ticket: boolean;
    policia: boolean;
    inventar: boolean;
    hazard: boolean;
    reputacia: boolean;
    pestiaren: boolean;
    vyroba: boolean;
    komunikacia: boolean;
    nehnutelnosti: boolean;
  };

  // Ceny – konfigurovateľné cez dashboard
  prices: {
    // Vodičské oprávnenia
    drivingLicense: {
      B_B1_BE: number;
      C1_C1E_C_CE: number;
      D1_D1E_D_DE: number;
      T: number;
    };
    // Zbrojné preukazy
    weaponPermit: {
      A: number;
      B: number;
      C: number;
      D: number;
    };
    psychotesty: number;
    // Elektrina
    electricityPerKwh: number;
    electricityTargetAccount?: string;
    // Palivá
    fuel: {
      SHELL_V_POWER_NITRO_BENZIN: number;
      SHELL_V_POWER_NITRO_DIESEL: number;
      SHELL_FUELSAVE_NATURAL_95: number;
      SHELL_FUELSAVE_DIESEL: number;
      EV_CHARGING: number;
    };
    fuelTargetAccount?: string;
    // Voda
    water: {
      PITNA_M3_S_DPH: number;
      PITNA_M3_BEZ_DPH: number;
      PITNA_LITER_S_DPH: number;
      PITNA_LITER_BEZ_DPH: number;
      ODPADOVA_M3_S_DPH: number;
      ODPADOVA_M3_BEZ_DPH: number;
      ODPADOVA_LITER_S_DPH: number;
      ODPADOVA_LITER_BEZ_DPH: number;
    };
    waterTargetAccount?: string;
  };
}

// ---- Player ----
export interface IPlayer {
  odiscordId: string;
  serverId: string;
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  robloxNick: string;
  createdAt: Date;

  // Doklady
  drivingLicenses: DrivingLicenseGroup[];
  weaponPermits: WeaponPermitType[];
  hasPsychotesty: boolean;

  // Bankové účty
  mainBankAccountId?: string;
  secondaryBankAccountIds: string[];

  // Inventár
  inventory: IInventoryItem[];

  // Zbrane
  weapons: IWeapon[];

  // Drony
  drones: IDrone[];

  // Reputácia
  reputation: number;

  // Kontakt
  phoneNumber?: string;
  email?: string;

  // Blacklist
  isBlacklisted: boolean;
  blacklistReason?: string;
}

// ---- Bank Account ----
export interface IBankAccount {
  accountId: string;       // IBAN formát
  ownerId: string;         // discordId
  serverId: string;
  balance: number;
  isMain: boolean;
  createdAt: Date;
}

// ---- Transaction ----
export interface ITransaction {
  transactionId: string;
  serverId: string;
  fromAccountId?: string;
  toAccountId?: string;
  amount: number;
  type: TransactionType;
  method?: PaymentMethod;
  description: string;
  createdAt: Date;
}

// ---- Vehicle ----
export interface IVehicle {
  vehicleId: string;
  serverId: string;
  ownerId: string;         // discordId
  name: string;
  type: string;
  licensePlate: string;    // ŠPZ
  color: string;
  inGarage: boolean;
  createdAt: Date;
}

// ---- Invoice ----
export interface IInvoice {
  invoiceId: string;       // INV-xxxxxx
  serverId: string;
  issuerId: string;        // discordId vystaviteľa
  recipientId: string;     // discordId príjemcu
  amount: number;
  reason: string;
  comment?: string;
  status: InvoiceStatus;
  threadId?: string;
  messageId?: string;
  createdAt: Date;
  paidAt?: Date;
}

// ---- Ticket ----
export interface ITicket {
  ticketId: string;
  serverId: string;
  userId: string;
  category: string;
  channelId: string;
  status: TicketStatus;
  createdAt: Date;
  closedAt?: Date;
}

// ---- Ticket Category ----
export interface ITicketCategory {
  name: string;
  emoji?: string;
  description?: string;
  supportRoles: string[];
}

// ---- Criminal Record ----
export interface ICriminalRecord {
  recordId: string;
  serverId: string;
  playerId: string;        // discordId
  offense: string;
  issuedBy: string;
  issuedAt: Date;
}

// ---- Fine / Pokuta ----
export interface IFine {
  fineId: string;
  serverId: string;
  playerId: string;
  issuerId: string;
  amount: number;
  reason: string;
  status: FineStatus;
  createdAt: Date;
  paidAt?: Date;
}

// ---- Property / Nehnuteľnosť ----
export interface IProperty {
  propertyId: string;
  serverId: string;
  ownerId: string;
  name: string;
  address: string;
  type: string;
  createdAt: Date;
}

// ---- Inventory Item ----
export interface IInventoryItem {
  itemId: string;
  name: string;
  quantity: number;
}

// ---- Weapon ----
export interface IWeapon {
  weaponId: string;
  name: string;
  type: string;
  registeredAt: Date;
}

// ---- Drone ----
export interface IDrone {
  droneId: string;
  name: string;
  type: string;
  registeredAt: Date;
}

// ---- Standing Order / Trvalý príkaz ----
export interface IStandingOrder {
  orderId: string;
  serverId: string;
  playerId: string;
  targetAccountId: string;
  amount: number;
  description: string;
  interval: string;        // napr. "monthly", "weekly"
  nextExecution: Date;
  isActive: boolean;
  createdAt: Date;
}

// ---- Medical Record / Spis o pacientovi ----
export interface IMedicalRecord {
  recordId: string;
  serverId: string;
  playerId: string;
  doctorId: string;
  diagnosis: string;
  treatment: string;
  createdAt: Date;
}

// ---- Shift / Šichta ----
export interface IShift {
  shiftId: string;
  serverId: string;
  playerId: string;
  startedAt: Date;
  endedAt?: Date;
  duration?: number;       // v minútach
}

// ---- Warning / Varovanie ----
export interface IWarning {
  warningId: string;
  serverId: string;
  playerId: string;
  issuerId: string;
  reason: string;
  createdAt: Date;
}

// ---- API Response types ----
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

// ---- JWT Payload ----
export interface JwtPayload {
  userId: string;
  username: string;
  discriminator: string;
  avatar?: string;
  guilds?: {
    id: string;
    name: string;
    icon?: string;
    permissions: number;
  }[];
}
