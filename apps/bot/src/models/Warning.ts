// ============================================
// CodePRO RP System - Warning Model
// ============================================

import mongoose, { Schema, Document } from 'mongoose';

export interface IWarningDoc extends Document {
  warningId: string;
  serverId: string;
  playerId: string;
  issuerId: string;
  reason: string;
  createdAt: Date;
}

const WarningSchema = new Schema<IWarningDoc>(
  {
    warningId: { type: String, required: true, unique: true },
    serverId: { type: String, required: true, index: true },
    playerId: { type: String, required: true, index: true },
    issuerId: { type: String, required: true },
    reason: { type: String, required: true },
  },
  { timestamps: true }
);

export const Warning = mongoose.model<IWarningDoc>('Warning', WarningSchema);
