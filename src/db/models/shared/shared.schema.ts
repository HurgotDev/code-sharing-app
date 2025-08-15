import {Schema} from "mongoose";

export interface SharedInterface {
  id?: number;
  sharedId: string;
  code: string;
  language: string;
  theme: string;
  ip?: string;
  userAgent: string;
  createdAt?: string;
}

export interface SharedRow {
  id: number;
  sharedId: string;
  code: string;
  language: string;
  theme: string;
  ip: string | null;
  userAgent: string;
  createdAt: string;
}

export const SharedSchema = new Schema<SharedInterface>({
  sharedId: {
    type: String,
    required: true,
  },
  code: {
    type: String,
    required: true,
  },
  language: {
    type: String,
    required: true,
  },
  theme: {
    type: String,
    required: true,
  },
  ip: {
    type: String,
  },
  userAgent: {
    type: String,
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});
