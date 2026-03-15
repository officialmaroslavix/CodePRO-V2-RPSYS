import mongoose, { Schema, Document } from 'mongoose';

export interface IWeapon extends Document {
  weaponId: string;
  serverId: string;
  ownerId: string;
  type: string;
  name: string;
  serialNumber: string;
  registeredAt: Date;
}

const WeaponSchema = new Schema<IWeapon>({
  weaponId: { type: String, required: true },
  serverId: { type: String, required: true },
  ownerId: { type: String, required: true },
  type: { type: String, required: true },
  name: { type: String, required: true },
  serialNumber: { type: String, required: true },
  registeredAt: { type: Date, default: Date.now },
});

export const Weapon = mongoose.model<IWeapon>('Weapon', WeaponSchema);
