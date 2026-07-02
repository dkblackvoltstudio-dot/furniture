import { Schema, model, Types } from 'mongoose';

interface IOrderItem {
  product: Types.ObjectId; // Reference to the Product
  quantity: number;
  price: number;           // We store the price at the TIME of purchase (in case it changes later!)
}

interface IOrder {
  user: Types.ObjectId;    // The Customer who bought it
  orderItems: IOrderItem[]; 
  totalPrice: number;
  isPaid: boolean;
  status: 'Processing' | 'Shipped' | 'Delivered' | 'Cancelled';
}

const orderSchema = new Schema<IOrder>({
  user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  orderItems: [
    {
      product: { type: Schema.Types.ObjectId, ref: 'Product', required: true },
      quantity: { type: Number, required: true },
      price: { type: Number, required: true },
    }
  ],
  totalPrice: { type: Number, required: true },
  isPaid: { type: Boolean, default: false },
  status: { type: String, enum: ['Processing', 'Shipped', 'Delivered', 'Cancelled'], default: 'Processing' },
}, { timestamps: true });

export const Order = model<IOrder>('Order', orderSchema);
