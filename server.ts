import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import path from "path";
import rateLimit from "express-rate-limit";
import { createServer as createViteServer } from "vite";
import authRoutes from './routes/authRoutes';
import productRoutes from './routes/productRoutes';
import orderRoutes from './routes/orderRoutes';
import { protect, restrictTo } from './middleware/authMiddleware';

// Load environment variables
dotenv.config();

const connectDB = async () => {
  if (process.env.MONGO_URI) {
    try {
      await mongoose.connect(process.env.MONGO_URI);
      console.log("✅ MongoDB Connected Successfully!");
    } catch (error) {
      console.error("❌ MongoDB Connection Failed ❌");
      console.error(error);
      process.exit(1);
    }
  } else {
    console.warn("MONGO_URI not found in environment variables. Database connection skipped.");
  }
};

async function startServer() {
  const app = express();
  
  // The port is hardcoded by the infrastructure for the AI Studio preview environment
  const PORT = 3000;

  // Trust proxy for rate limiting behind reverse proxy
  app.set('trust proxy', 1);

  // Middleware (The "Rules" for incoming requests)
  app.use(cors());
  app.use(express.json()); // This allows the server to read JSON data

  // Rate Limiting
  const apiLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100, // Limit each IP to 100 requests per `window` (here, per 15 minutes)
    standardHeaders: true, // Return rate limit info in the `RateLimit-*` headers
    legacyHeaders: false, // Disable the `X-RateLimit-*` headers
    message: "Too many requests from this IP, please try again after 15 minutes"
  });

  // Apply the rate limiting middleware to API calls only
  app.use('/api/', apiLimiter);

  // Connect to MongoDB Atlas
  await connectDB();

  // --- THE ROUTES ---
  app.use('/api/auth', authRoutes);
  app.use('/api/products', productRoutes);
  app.use('/api/orders', orderRoutes);

  // The first "Route" (The Test)
  // We use /api here because the frontend will take up the main / route
  app.get("/api", (req, res) => {
    res.send("The Furniture Marketplace Server is Running! 🚀");
  });

  // Your Test Route from the last mission
  const testModelsRoute = async (req: express.Request, res: express.Response) => {
    try {
      res.send("Models are successfully linked and DB is connected! ✅");
    } catch (error) {
      res.status(500).send("Error: " + error);
    }
  };
  
  app.get('/api/test-models', testModelsRoute);
  app.get('/test-models', testModelsRoute);

  // --- TEST PROTECTED ROUTES ---

  // 1. A route that anyone (even logged in) can access
  app.get('/api/public', (req, res) => {
    res.send("Anyone can see this! 🌍");
  });

  // 2. A route that ONLY logged-in users can access
  app.get('/api/private', protect, (req, res) => {
    res.send(`Welcome, ${req.user?.name}! You are logged in. 🔒`);
  });

  // 3. A route that ONLY Sellers or Admins can access
  app.post('/api/seller-only', protect, restrictTo('seller', 'admin'), (req, res) => {
    res.send("Success! You are a seller and you just added a product. 🛋️");
  });

  // 4. A route that ONLY Admins can access
  app.get('/api/admin-only', protect, restrictTo('admin'), (req, res) => {
    res.send("Welcome, Boss! You are in the Admin Command Center. 👑");
  });

  // Vite middleware for development - serves the React frontend
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Production behavior
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server is running on port ${PORT}`);
  });
}

startServer();
