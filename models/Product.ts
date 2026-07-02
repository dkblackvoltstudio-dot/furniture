import { Schema, model, Types } from 'mongoose';

interface IProduct {
  name: string;
  sku: string;           // Your unique identifier
  description: string;
  price: number;
  stock: number;
  dimensions: {
    length: number;
    width: number;
    height: number;
  };
  category: string;
  seller: Types.ObjectId; // THE MAGIC: This links the product to a specific User's ID
}

const productSchema = new Schema<IProduct>({
  name: { type: String, required: true },
  sku: { type: String, required: true, unique: true }, // Unique SKU prevents duplicate items
  description: { type: String, required: true },
  price: { type: Number, required: true },
  stock: { type: Number, required: true },
  dimensions: {
    length: { type: Number, required: true },
    width: { type: Number, required: true },
    height: { type: Number, required: true },
  },
  category: { type: String, required: true },
  // This 'ref' tells Mongoose: "The seller ID here belongs to a User in the User model"
  seller: { type: Schema.Types.ObjectId, ref: 'User', required: true },
}, { timestamps: true });

export const Product = model<IProduct>('Product', productSchema);
