import mongoose, { Schema, Document } from 'mongoose';

export interface IMedicalRecord extends Document {
  playerId: string;
  serverId: string;
  bloodType: string;
  allergies: string[];
  medications: string[];
  conditions: string[];
  lastVisit: Date;
}

const MedicalRecordSchema = new Schema<IMedicalRecord>({
  playerId: { type: String, required: true },
  serverId: { type: String, required: true },
  bloodType: { type: String, default: 'Unknown' },
  allergies: [{ type: String }],
  medications: [{ type: String }],
  conditions: [{ type: String }],
  lastVisit: { type: Date, default: Date.now },
});

export const MedicalRecord = mongoose.model<IMedicalRecord>('MedicalRecord', MedicalRecordSchema);
