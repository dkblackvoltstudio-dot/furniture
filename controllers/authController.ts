import { Request, Response } from 'express';
import { User } from '../models/User';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'super_secret_key_123';

// --- REGISTER ---
export const register = async (req: Request, res: Response): Promise<void> => {
  try {
    const { name, email, password, role } = req.body;

    // 1. Check if user already exists
    const userExists = await User.findOne({ email });
    if (userExists) {
      res.status(400).json({ message: "User already exists" });
      return;
    }

    // 2. Shred the password (Hash it)
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // 3. Create the user
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      role // 'customer', 'seller', or 'admin'
    });

    const token = jwt.sign(
      { id: user._id, role: user.role }, 
      JWT_SECRET, 
      { expiresIn: '1d' }
    );

    res.status(201).json({ 
      message: "User registered successfully!",
      token,
      user: { id: user._id, name: user.name, role: user.role, email: user.email, phone: user.phone, address: user.address, isVerified: user.isVerified }
    });
  } catch (error) {
    res.status(500).json({ message: "Server error during registration" });
  }
};

// --- LOGIN ---
export const login = async (req: Request, res: Response): Promise<void> => {
  try {
    const { email, password } = req.body;

    // 1. Find the user
    const user = await User.findOne({ email });
    if (!user) {
      res.status(400).json({ message: "Invalid Credentials" });
      return;
    }

    // 2. Compare the shredded password with the one provided
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      res.status(400).json({ message: "Invalid Credentials" });
      return;
    }

    // 3. Create the "Digital ID Card" (JWT)
    const token = jwt.sign(
      { id: user._id, role: user.role }, 
      JWT_SECRET, 
      { expiresIn: '1d' }
    );

    res.json({
      token,
      user: { id: user._id, name: user.name, role: user.role, email: user.email, phone: user.phone, address: user.address, isVerified: user.isVerified }
    });
  } catch (error) {
    res.status(500).json({ message: "Server error during login" });
  }
};

// --- UPDATE PROFILE ---
export const updateProfile = async (req: any, res: Response): Promise<void> => {
  try {
    const user = await User.findById(req.user.id);
    
    if (!user) {
      res.status(404).json({ message: "User not found" });
      return;
    }

    user.name = req.body.name || user.name;
    user.email = req.body.email || user.email;
    if (req.body.phone !== undefined) user.phone = req.body.phone;
    if (req.body.address !== undefined) user.address = req.body.address;

    if (req.body.password) {
      const salt = await bcrypt.genSalt(10);
      user.password = await bcrypt.hash(req.body.password, salt);
    }

    const updatedUser = await user.save();

    res.json({
      id: updatedUser._id,
      name: updatedUser.name,
      email: updatedUser.email,
      role: updatedUser.role,
      phone: updatedUser.phone,
      address: updatedUser.address,
      isVerified: updatedUser.isVerified
    });
  } catch (error) {
    res.status(500).json({ message: "Server error during profile update" });
  }
};

// --- GET ALL SELLERS (Admin Only) ---
export const getSellers = async (req: any, res: Response): Promise<void> => {
  try {
    const sellers = await User.find({ role: 'seller' }).select('-password');
    res.json(sellers);
  } catch (error) {
    res.status(500).json({ message: "Server error fetching sellers" });
  }
};

// --- VERIFY SELLER (Admin Only) ---
export const verifySeller = async (req: any, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { isVerified } = req.body;
    
    const user = await User.findById(id);
    if (!user) {
      res.status(404).json({ message: "User not found" });
      return;
    }

    if (user.role !== 'seller') {
      res.status(400).json({ message: "User is not a seller" });
      return;
    }

    user.isVerified = isVerified;
    await user.save();

    res.json({ message: `Seller verification updated to ${isVerified}`, user });
  } catch (error) {
    res.status(500).json({ message: "Server error updating seller verification" });
  }
};
