import { Request, Response } from 'express';
import { Product } from '../models/Product';

// 1. CREATE A PRODUCT (Only for Sellers/Admins)
export const createProduct = async (req: any, res: Response) => {
  try {
    // If the user is a seller, check if they are verified
    if (req.user.role === 'seller' && !req.user.isVerified) {
      res.status(403).json({ message: "Seller account pending verification. You cannot upload products yet." });
      return;
    }

    // We take the product data from the body, 
    // but we FORCE the seller ID to be the ID of the logged-in user.
    const productData = {
      ...req.body,
      seller: req.user.id 
    };

    const product = await Product.create(productData);
    res.status(201).json({ message: "Product added successfully!", product });
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};

// 2. GET ALL PRODUCTS (Enhanced with Search, Filter, and Pagination)
export const getAllProducts = async (req: Request, res: Response) => {
  try {
    // 1. Extract Query Parameters
    const { search, category, minPrice, maxPrice, page, limit } = req.query;

    // 2. Build the "Query Object" (This is what we send to MongoDB)
    let query: any = {};

    // Search by Name (using Regex for partial matching, e.g., "sof" finds "sofa")
    if (search) {
      query.name = { $regex: search, $options: 'i' }; // 'i' means case-insensitive
    }

    // Filter by Category
    if (category) {
      query.category = category;
    }

    // Filter by Price Range
    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = Number(minPrice); // $gte = Greater Than or Equal
      if (maxPrice) query.price.$lte = Number(maxPrice); // $lte = Less Than or Equal
    }

    // 3. Handle Pagination Logic
    // If no page is provided, default to page 1. Limit defaults to 10 items.
    const pageNum = Number(page) || 1;
    const limitNum = Number(limit) || 10;
    const skip = (pageNum - 1) * limitNum;

    // 4. Execute the Query
    const products = await Product.find(query)
      .limit(limitNum)
      .skip(skip)
      .populate('seller', 'name email')
      .sort({ createdAt: -1 }); // Newest products first

    // 5. Get Total Count (Required for the Frontend to know how many pages exist)
    const totalProducts = await Product.countDocuments(query);

    res.status(200).json({
      success: true,
      count: products.length,
      total: totalProducts,
      totalPages: Math.ceil(totalProducts / limitNum),
      currentPage: pageNum,
      products
    });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

// 3. GET SINGLE PRODUCT (Public - Anyone can see)
export const getProductById = async (req: Request, res: Response) => {
  try {
    const product = await Product.findById(req.params.id).populate('seller', 'name');
    if (!product) {
      res.status(404).json({ message: "Product not found" });
      return;
    }
    res.status(200).json(product);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

// 4. UPDATE A PRODUCT (Only the Owner or Admin)
export const updateProduct = async (req: any, res: Response) => {
  try {
    let product = await Product.findById(req.params.id);

    if (!product) {
      res.status(404).json({ message: "Product not found" });
      return;
    }

    // SECURITY CHECK: Is the logged-in user the owner or an admin?
    if (product.seller.toString() !== req.user.id && req.user.role !== 'admin') {
      res.status(403).json({ message: "Not authorized to update this product" });
      return;
    }

    product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.status(200).json({ message: "Product updated!", product });
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};

// 5. DELETE A PRODUCT (Only the Owner or Admin)
export const deleteProduct = async (req: any, res: Response) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      res.status(404).json({ message: "Product not found" });
      return;
    }

    // SECURITY CHECK
    if (product.seller.toString() !== req.user.id && req.user.role !== 'admin') {
      res.status(403).json({ message: "Not authorized to delete this product" });
      return;
    }

    await product.deleteOne();
    res.status(200).json({ message: "Product deleted successfully!" });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};
