import { Router } from 'express';
import { protect } from '../middleware/auth';
import { requireAdmin } from '../middleware/admin';
import { uploadLimiter } from '../middleware/rateLimiter';
import { upload } from '../middleware/upload';
import {
  uploadProductImage,
  uploadMultipleImages,
  deleteImage,
} from '../controllers/upload.controller';

const router = Router();

router.post('/single', protect, requireAdmin, uploadLimiter, upload.single('image'), uploadProductImage);
router.post('/multiple', protect, requireAdmin, uploadLimiter, upload.array('images', 5), uploadMultipleImages);
router.delete('/', protect, requireAdmin, deleteImage);

export default router;
