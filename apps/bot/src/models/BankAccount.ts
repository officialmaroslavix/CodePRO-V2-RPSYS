// ============================================
// CodePRO RP System - Bank Account Model
// ============================================

import mongoose, { Schema, Document } from 'mongoose';

export interface IBankAccountDoc extends Document {
  accountId: string;       // IBAN
  ownerId: string;         // discordId
  serverId: string;
  balance: number;
  isMain: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const BankAccountSchema = new Schema<IBankAccountDoc>(
  {
    accountId: { type: String, required: true, unique: true, index: true },
    ownerId: { type: String, required: true, index: true },
    serverId: { type: String, required: true, index: true },
    balance: { type: Number, default: 0 },
    isMain: { type: Boolean, default: false },
  },
  { timestamps: true }
);

BankAccountSchema.index({ ownerId: 1, serverId: 1 });

export const BankAccount = mongoose.model<IBankAccountDoc>('BankAccount', BankAccountSchema);
