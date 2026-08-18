import { Router } from 'express';
import { protect } from '../middleware/auth';
import { requireAdmin } from '../middleware/admin';
import { validate } from '../middleware/validate';
import { productQuerySchema, createProductSchema, updateProductSchema } from '../validators/product.validator';
import {
  getAllProducts,
  getProductBySlug,
  getFeatured,
  getNewArrivalsCtrl,
  getSaleProductsCtrl,
  getRelated,
  searchProductsCtrl,
  createProduct,
  updateProduct,
  deleteProduct,
} from '../controllers/product.controller';

const router = Router();

// Public
router.get('/', validate(productQuerySchema), getAllProducts);
router.get('/featured', getFeatured);
router.get('/new-arrivals', getNewArrivalsCtrl);
router.get('/sale', getSaleProductsCtrl);
router.get('/search', searchProductsCtrl);
router.get('/:slug', getProductBySlug);
router.get('/:id/related', getRelated);

// Admin
router.post('/', protect, requireAdmin, validate(createProductSchema), createProduct);
router.put('/:id', protect, requireAdmin, validate(updateProductSchema), updateProduct);
router.delete('/:id', protect, requireAdmin, deleteProduct);

export default router;
