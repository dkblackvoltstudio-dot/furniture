import { Response } from 'express';
import jwt from 'jsonwebtoken';
import { User } from '../models/User';

const JWT_SECRET = process.env.JWT_SECRET || 'super_secret_key_123';

// 1. THE PROTECT MIDDLEWARE (Checks if the token is valid)
export const protect = async (req: any, res: Response, next: any) => {
  let token;

  // Check if token exists in the Authorization header (Format: Bearer <token>)
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (!token) {
    return res.status(401).json({ message: "Not authorized. No token provided." });
  }

  try {
    // Verify the token
    const decoded = jwt.verify(token, JWT_SECRET) as { id: string; role: string };

    // Find the user and attach them to the request object
    req.user = await User.findById(decoded.id);

    if (!req.user) {
      return res.status(401).json({ message: "User no longer exists." });
    }

    next(); // Move to the next function (The Controller)
  } catch (error) {
    return res.status(401).json({ message: "Not authorized. Invalid token." });
  }
};

// 2. THE RESTRICT TO MIDDLEWARE (Checks the Role)
export const restrictTo = (...roles: string[]) => {
  return (req: any, res: Response, next: any) => {
    // Check if the user's role is in the allowed list
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ 
        message: `Role ${req.user.role} is not allowed to access this resource!` 
      });
    }
    next();
  };
};
