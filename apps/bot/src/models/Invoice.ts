// ============================================
// CodePRO RP System - Invoice Model
// ============================================

import mongoose, { Schema, Document } from 'mongoose';
import { InvoiceStatus } from '@codepro/shared';

export interface IInvoiceDoc extends Document {
  invoiceId: string;
  serverId: string;
  issuerId: string;
  recipientId: string;
  amount: number;
  reason: string;
  comment?: string;
  status: InvoiceStatus;
  threadId?: string;
  messageId?: string;
  paidAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const InvoiceSchema = new Schema<IInvoiceDoc>(
  {
    invoiceId: { type: String, required: true, unique: true },
    serverId: { type: String, required: true, index: true },
    issuerId: { type: String, required: true },
    recipientId: { type: String, required: true },
    amount: { type: Number, required: true },
    reason: { type: String, required: true },
    comment: { type: String },
    status: {
      type: String,
      enum: Object.values(InvoiceStatus),
      default: InvoiceStatus.PENDING,
    },
    threadId: { type: String },
    messageId: { type: String },
    paidAt: { type: Date },
  },
  { timestamps: true }
);

export const Invoice = mongoose.model<IInvoiceDoc>('Invoice', InvoiceSchema);
