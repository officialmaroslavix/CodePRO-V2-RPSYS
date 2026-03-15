// ============================================
// CodePRO RP System - Player Model
// ============================================

import mongoose, { Schema, Document } from 'mongoose';
import { DrivingLicenseGroup, WeaponPermitType } from '@codepro/shared';

export interface IPlayerDoc extends Document {
  discordId: string;
  serverId: string;
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  robloxNick: string;
  drivingLicenses: DrivingLicenseGroup[];
  weaponPermits: WeaponPermitType[];
  hasPsychotesty: boolean;
  mainBankAccountId?: string;
  secondaryBankAccountIds: string[];
  inventory: { itemId: string; name: string; quantity: number }[];
  weapons: { weaponId: string; name: string; type: string; registeredAt: Date }[];
  drones: { droneId: string; name: string; type: string; registeredAt: Date }[];
  reputation: number;
  phoneNumber?: string;
  email?: string;
  isBlacklisted: boolean;
  blacklistReason?: string;
  createdAt: Date;
  updatedAt: Date;
}

const PlayerSchema = new Schema<IPlayerDoc>(
  {
    discordId: { type: String, required: true, index: true },
    serverId: { type: String, required: true, index: true },
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    dateOfBirth: { type: String, required: true },
    robloxNick: { type: String, required: true },
    drivingLicenses: [{ type: String, enum: Object.values(DrivingLicenseGroup) }],
    weaponPermits: [{ type: String, enum: Object.values(WeaponPermitType) }],
    hasPsychotesty: { type: Boolean, default: false },
    mainBankAccountId: { type: String },
    secondaryBankAccountIds: [{ type: String }],
    inventory: [
      {
        itemId: { type: String, required: true },
        name: { type: String, required: true },
        quantity: { type: Number, default: 1 },
      },
    ],
    weapons: [
      {
        weaponId: { type: String, required: true },
        name: { type: String, required: true },
        type: { type: String, required: true },
        registeredAt: { type: Date, default: Date.now },
      },
    ],
    drones: [
      {
        droneId: { type: String, required: true },
        name: { type: String, required: true },
        type: { type: String, required: true },
        registeredAt: { type: Date, default: Date.now },
      },
    ],
    reputation: { type: Number, default: 0 },
    phoneNumber: { type: String },
    email: { type: String },
    isBlacklisted: { type: Boolean, default: false },
    blacklistReason: { type: String },
  },
  { timestamps: true }
);

// Compound index – hráč môže mať len 1 postavu na server
PlayerSchema.index({ discordId: 1, serverId: 1 }, { unique: true });

export const Player = mongoose.model<IPlayerDoc>('Player', PlayerSchema);
