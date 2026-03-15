// ============================================
// CodePRO RP System - Ticket Model
// ============================================

import mongoose, { Schema, Document } from 'mongoose';
import { TicketStatus } from '@codepro/shared';

export interface ITicketDoc extends Document {
  ticketId: string;
  serverId: string;
  userId: string;
  category: string;
  channelId: string;
  status: TicketStatus;
  closedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const TicketSchema = new Schema<ITicketDoc>(
  {
    ticketId: { type: String, required: true, unique: true },
    serverId: { type: String, required: true, index: true },
    userId: { type: String, required: true },
    category: { type: String, required: true },
    channelId: { type: String, required: true },
    status: {
      type: String,
      enum: Object.values(TicketStatus),
      default: TicketStatus.OPEN,
    },
    closedAt: { type: Date },
  },
  { timestamps: true }
);

export const Ticket = mongoose.model<ITicketDoc>('Ticket', TicketSchema);
