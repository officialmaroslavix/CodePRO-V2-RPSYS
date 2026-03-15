import mongoose, { Schema, Document } from 'mongoose';

export interface IDrone extends Document {
  droneId: string;
  serverId: string;
  ownerId: string;
  name: string;
  model: string;
  serialNumber: string;
  registeredAt: Date;
}

const DroneSchema = new Schema<IDrone>({
  droneId: { type: String, required: true },
  serverId: { type: String, required: true },
  ownerId: { type: String, required: true },
  name: { type: String, required: true },
  model: { type: String, required: true },
  serialNumber: { type: String, required: true },
  registeredAt: { type: Date, default: Date.now },
});

export const Drone = mongoose.model<IDrone>('Drone', DroneSchema);
