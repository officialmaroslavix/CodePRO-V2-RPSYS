// ============================================
// CodePRO RP System - Transaction Model
// ============================================

import mongoose, { Schema, Document } from 'mongoose';
import { TransactionType, PaymentMethod } from '@codepro/shared';

export interface ITransactionDoc extends Document {
  transactionId: string;
  serverId: string;
  fromAccountId?: string;
  toAccountId?: string;
  amount: number;
  type: TransactionType;
  method?: PaymentMethod;
  description: string;
  createdAt: Date;
}

const TransactionSchema = new Schema<ITransactionDoc>(
  {
    transactionId: { type: String, required: true, unique: true },
    serverId: { type: String, required: true, index: true },
    fromAccountId: { type: String },
    toAccountId: { type: String },
    amount: { type: Number, required: true },
    type: { type: String, enum: Object.values(TransactionType), required: true },
    method: { type: String, enum: Object.values(PaymentMethod) },
    description: { type: String, required: true },
  },
  { timestamps: true }
);

export const Transaction = mongoose.model<ITransactionDoc>('Transaction', TransactionSchema);
