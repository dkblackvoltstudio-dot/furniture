import { Schema, model } from 'mongoose';

// 1. The TypeScript Interface (The "Rules" for coding)
export interface IUser {
  name: string;
  email: string;
  password: string;
  role: 'customer' | 'seller' | 'admin'; // The most important part for Multi-Vendor!
  phone?: string;
  address?: string;
  isVerified?: boolean; // For seller verification
}

// 2. The Mongoose Schema (The "Rules" for the Database)
const userSchema = new Schema<IUser>({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true }, // Unique prevents two people from using the same email
  password: { type: String, required: true },
  role: { 
    type: String, 
    enum: ['customer', 'seller', 'admin'], // This ensures NO ONE can have a random role like 'thief'
    default: 'customer' 
  },
  phone: { type: String, required: false },
  address: { type: String, required: false },
  isVerified: { type: Boolean, default: false }, // Default to false for sellers
}, { timestamps: true }); // Automatically tracks when a user was created/updated

export const User = model<IUser>('User', userSchema);
