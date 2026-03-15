// ============================================
// CodePRO RP System - Property (Nehnuteľnosť) Model
// ============================================

import mongoose, { Schema, Document } from 'mongoose';

export interface IPropertyDoc extends Document {
  propertyId: string;
  serverId: string;
  ownerId: string;
  name: string;
  address: string;
  type: string;
  createdAt: Date;
  updatedAt: Date;
}

const PropertySchema = new Schema<IPropertyDoc>(
  {
    propertyId: { type: String, required: true, unique: true },
    serverId: { type: String, required: true, index: true },
    ownerId: { type: String, required: true, index: true },
    name: { type: String, required: true },
    address: { type: String, required: true },
    type: { type: String, required: true },
  },
  { timestamps: true }
);

export const Property = mongoose.model<IPropertyDoc>('Property', PropertySchema);
