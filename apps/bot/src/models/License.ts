// ============================================
// CodePRO RP System - License Model
// ============================================

import mongoose, { Schema, Document } from 'mongoose';
import { LicenseType, LicenseStatus } from '@codepro/shared';

export interface ILicenseDoc extends Document {
  serverId: string;
  type: LicenseType;
  status: LicenseStatus;
  activatedAt: Date;
  expiresAt?: Date;
  customBotToken?: string;
  customBotName?: string;
  customBotAvatar?: string;
  activatedBy: string; // Admin Discord ID who activated
  createdAt: Date;
  updatedAt: Date;
}

const LicenseSchema = new Schema<ILicenseDoc>(
  {
    serverId: { type: String, required: true, unique: true, index: true },
    type: {
      type: String,
      enum: Object.values(LicenseType),
      default: LicenseType.BASIC,
    },
    status: {
      type: String,
      enum: Object.values(LicenseStatus),
      default: LicenseStatus.ACTIVE,
    },
    activatedAt: { type: Date, default: Date.now },
    expiresAt: { type: Date },
    customBotToken: { type: String },
    customBotName: { type: String },
    customBotAvatar: { type: String },
    activatedBy: { type: String, default: 'system' },
  },
  { timestamps: true }
);

export const License = mongoose.model<ILicenseDoc>('License', LicenseSchema);
