import mongoose, { Schema, Document } from 'mongoose';

export interface IShift extends Document {
  playerId: string;
  serverId: string;
  job: string;
  hours: number;
  hourlyRate: number;
  earnings: number;
  date: Date;
}

const ShiftSchema = new Schema<IShift>({
  playerId: { type: String, required: true },
  serverId: { type: String, required: true },
  job: { type: String, required: true },
  hours: { type: Number, required: true },
  hourlyRate: { type: Number, required: true },
  earnings: { type: Number, required: true },
  date: { type: Date, default: Date.now },
});

export const Shift = mongoose.model<IShift>('Shift', ShiftSchema);

