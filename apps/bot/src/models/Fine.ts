// ============================================
// CodePRO RP System - Fine (Pokuta) Model
// ============================================

import mongoose, { Schema, Document } from 'mongoose';
import { FineStatus } from '@codepro/shared';

export interface IFineDoc extends Document {
  fineId: string;
  serverId: string;
  playerId: string;
  issuerId: string;
  amount: number;
  reason: string;
  status: FineStatus;
  paidAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const FineSchema = new Schema<IFineDoc>(
  {
    fineId: { type: String, required: true, unique: true },
    serverId: { type: String, required: true, index: true },
    playerId: { type: String, required: true, index: true },
    issuerId: { type: String, required: true },
    amount: { type: Number, required: true },
    reason: { type: String, required: true },
    status: {
      type: String,
      enum: Object.values(FineStatus),
      default: FineStatus.NEZAPLATENA,
    },
    paidAt: { type: Date },
  },
  { timestamps: true }
);

export const Fine = mongoose.model<IFineDoc>('Fine', FineSchema);
