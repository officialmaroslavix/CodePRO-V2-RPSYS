// ============================================
// CodePRO RP System - Criminal Record Model
// ============================================

import mongoose, { Schema, Document } from 'mongoose';

export interface ICriminalRecordDoc extends Document {
  recordId: string;
  serverId: string;
  playerId: string;
  offense: string;
  issuedBy: string;
  issuedAt: Date;
  createdAt: Date;
}

const CriminalRecordSchema = new Schema<ICriminalRecordDoc>(
  {
    recordId: { type: String, required: true, unique: true },
    serverId: { type: String, required: true, index: true },
    playerId: { type: String, required: true, index: true },
    offense: { type: String, required: true },
    issuedBy: { type: String, required: true },
    issuedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

export const CriminalRecord = mongoose.model<ICriminalRecordDoc>('CriminalRecord', CriminalRecordSchema);
