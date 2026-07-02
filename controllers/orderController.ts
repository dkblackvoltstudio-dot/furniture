import { Request, Response } from 'express';
import { Order } from '../models/Order';
import { Product } from '../models/Product';

// 1. CREATE ORDER (The Transaction)
export const createOrder = async (req: any, res: Response) => {
  try {
    const { orderItems, totalPrice } = req.body;

    if (orderItems && orderItems.length === 0) {
      res.status(400).json({ message: "No order items found" });
      return;
    }

    // A. Validate Stock and Calculate actual total
    for (const item of orderItems) {
      const product = await Product.findById(item.product);
      if (!product) {
        res.status(404).json({ message: `Product ${item.product} not found` });
        return;
      }
      if (product.stock < item.quantity) {
        res.status(400).json({ message: `Not enough stock for ${product.name}` });
        return;
      }
    }

    // B. Reduce Stock for each item
    for (const item of orderItems) {
      await Product.findByIdAndUpdate(item.product, {
        $inc: { stock: -item.quantity } // $inc with a negative number subtracts from the total
      });
    }

    // C. Create the Order
    const order = await Order.create({
      user: req.user.id, // From our 'protect' middleware
      orderItems,
      totalPrice
    });

    res.status(201).json({ message: "Order placed successfully!", order });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

// 2. GET MY ORDERS (For the Customer)
export const getMyOrders = async (req: any, res: Response) => {
  try {
    const orders = await Order.find({ user: req.user.id }).populate('orderItems.product', 'name');
    res.status(200).json(orders);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};
