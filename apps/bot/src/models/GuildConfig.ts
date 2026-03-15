// ============================================
// CodePRO RP System - Guild Configuration Model
// ============================================

import mongoose, { Schema, Document } from 'mongoose';
import { DEFAULT_PRICES } from '@codepro/shared';

export interface IGuildConfigDoc extends Document {
  serverId: string;
  serverName: string;
  serverIcon?: string;
  language: string;
  country: string;
  channels: {
    doklady?: string;
    faktury?: string;
    ticketPanel?: string;
    ticketLog?: string;
    ekonomikaLog?: string;
    reputaciaLog?: string;
    adminLog?: string;
  };
  roles: {
    admin?: string;
    support?: string[];
    policia?: string;
    hasici?: string;
    zdravotnici?: string;
  };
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
  prices: {
    drivingLicense: {
      B_B1_BE: number;
      C1_C1E_C_CE: number;
      D1_D1E_D_DE: number;
      T: number;
    };
    weaponPermit: {
      A: number;
      B: number;
      C: number;
      D: number;
    };
    psychotesty: number;
    electricityPerKwh: number;
    electricityTargetAccount?: string;
    fuel: {
      SHELL_V_POWER_NITRO_BENZIN: number;
      SHELL_V_POWER_NITRO_DIESEL: number;
      SHELL_FUELSAVE_NATURAL_95: number;
      SHELL_FUELSAVE_DIESEL: number;
      EV_CHARGING: number;
    };
    fuelTargetAccount?: string;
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
  ticketCategories: {
    name: string;
    emoji?: string;
    description?: string;
    supportRoles: string[];
  }[];
  createdAt: Date;
  updatedAt: Date;
}

const GuildConfigSchema = new Schema<IGuildConfigDoc>(
  {
    serverId: { type: String, required: true, unique: true, index: true },
    serverName: { type: String, required: true },
    serverIcon: { type: String },
    language: { type: String, default: 'en' }, // BASIC = en, ostatné si môžu zmeniť
    country: { type: String, default: 'Slovensko' },
    channels: {
      doklady: { type: String },
      faktury: { type: String },
      ticketPanel: { type: String },
      ticketLog: { type: String },
      ekonomikaLog: { type: String },
      reputaciaLog: { type: String },
      adminLog: { type: String },
    },
    roles: {
      admin: { type: String },
      support: [{ type: String }],
      policia: { type: String },
      hasici: { type: String },
      zdravotnici: { type: String },
    },
    modules: {
      doklady: { type: Boolean, default: true },
      ekonomika: { type: Boolean, default: true },
      banka: { type: Boolean, default: true },
      ticket: { type: Boolean, default: true },
      policia: { type: Boolean, default: true },
      inventar: { type: Boolean, default: true },
      hazard: { type: Boolean, default: true },
      reputacia: { type: Boolean, default: true },
      pestiaren: { type: Boolean, default: true },
      vyroba: { type: Boolean, default: true },
      komunikacia: { type: Boolean, default: true },
      nehnutelnosti: { type: Boolean, default: true },
    },
    prices: {
      drivingLicense: {
        B_B1_BE: { type: Number, default: DEFAULT_PRICES.drivingLicense.B_B1_BE },
        C1_C1E_C_CE: { type: Number, default: DEFAULT_PRICES.drivingLicense.C1_C1E_C_CE },
        D1_D1E_D_DE: { type: Number, default: DEFAULT_PRICES.drivingLicense.D1_D1E_D_DE },
        T: { type: Number, default: DEFAULT_PRICES.drivingLicense.T },
      },
      weaponPermit: {
        A: { type: Number, default: DEFAULT_PRICES.weaponPermit.A },
        B: { type: Number, default: DEFAULT_PRICES.weaponPermit.B },
        C: { type: Number, default: DEFAULT_PRICES.weaponPermit.C },
        D: { type: Number, default: DEFAULT_PRICES.weaponPermit.D },
      },
      psychotesty: { type: Number, default: DEFAULT_PRICES.psychotesty },
      electricityPerKwh: { type: Number, default: DEFAULT_PRICES.electricityPerKwh },
      electricityTargetAccount: { type: String },
      fuel: {
        SHELL_V_POWER_NITRO_BENZIN: { type: Number, default: DEFAULT_PRICES.fuel.SHELL_V_POWER_NITRO_BENZIN },
        SHELL_V_POWER_NITRO_DIESEL: { type: Number, default: DEFAULT_PRICES.fuel.SHELL_V_POWER_NITRO_DIESEL },
        SHELL_FUELSAVE_NATURAL_95: { type: Number, default: DEFAULT_PRICES.fuel.SHELL_FUELSAVE_NATURAL_95 },
        SHELL_FUELSAVE_DIESEL: { type: Number, default: DEFAULT_PRICES.fuel.SHELL_FUELSAVE_DIESEL },
        EV_CHARGING: { type: Number, default: DEFAULT_PRICES.fuel.EV_CHARGING },
      },
      fuelTargetAccount: { type: String },
      water: {
        PITNA_M3_S_DPH: { type: Number, default: DEFAULT_PRICES.water.PITNA_M3_S_DPH },
        PITNA_M3_BEZ_DPH: { type: Number, default: DEFAULT_PRICES.water.PITNA_M3_BEZ_DPH },
        PITNA_LITER_S_DPH: { type: Number, default: DEFAULT_PRICES.water.PITNA_LITER_S_DPH },
        PITNA_LITER_BEZ_DPH: { type: Number, default: DEFAULT_PRICES.water.PITNA_LITER_BEZ_DPH },
        ODPADOVA_M3_S_DPH: { type: Number, default: DEFAULT_PRICES.water.ODPADOVA_M3_S_DPH },
        ODPADOVA_M3_BEZ_DPH: { type: Number, default: DEFAULT_PRICES.water.ODPADOVA_M3_BEZ_DPH },
        ODPADOVA_LITER_S_DPH: { type: Number, default: DEFAULT_PRICES.water.ODPADOVA_LITER_S_DPH },
        ODPADOVA_LITER_BEZ_DPH: { type: Number, default: DEFAULT_PRICES.water.ODPADOVA_LITER_BEZ_DPH },
      },
      waterTargetAccount: { type: String },
    },
    ticketCategories: [
      {
        name: { type: String, required: true },
        emoji: { type: String },
        description: { type: String },
        supportRoles: [{ type: String }],
      },
    ],
  },
  { timestamps: true }
);

export const GuildConfig = mongoose.model<IGuildConfigDoc>('GuildConfig', GuildConfigSchema);
