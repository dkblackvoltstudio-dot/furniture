import { Router } from 'express';
import { 
  createProduct, 
  getAllProducts, 
  getProductById, 
  updateProduct, 
  deleteProduct 
} from '../controllers/productController';
import { protect, restrictTo } from '../middleware/authMiddleware';

const router = Router();

// PUBLIC ROUTES
router.get('/', getAllProducts);          // View all
router.get('/:id', getProductById);       // View one

// PROTECTED ROUTES (Requires Login + Seller/Admin Role)
router.post('/', protect, restrictTo('seller', 'admin'), createProduct);
router.put('/:id', protect, updateProduct);
router.delete('/:id', protect, deleteProduct);

export default router;
