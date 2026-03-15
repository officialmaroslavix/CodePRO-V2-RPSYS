// ============================================
// CodePRO RP System - Vehicle Model
// ============================================

import mongoose, { Schema, Document } from 'mongoose';

export interface IVehicleDoc extends Document {
  vehicleId: string;
  serverId: string;
  ownerId: string;
  name: string;
  type: string;
  licensePlate: string;
  color: string;
  inGarage: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const VehicleSchema = new Schema<IVehicleDoc>(
  {
    vehicleId: { type: String, required: true, unique: true },
    serverId: { type: String, required: true, index: true },
    ownerId: { type: String, required: true, index: true },
    name: { type: String, required: true },
    type: { type: String, required: true },
    licensePlate: { type: String, required: true },
    color: { type: String, required: true },
    inGarage: { type: Boolean, default: false },
  },
  { timestamps: true }
);

VehicleSchema.index({ serverId: 1, licensePlate: 1 }, { unique: true });

export const Vehicle = mongoose.model<IVehicleDoc>('Vehicle', VehicleSchema);
