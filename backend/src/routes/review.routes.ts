import { Router } from 'express';
import { protect } from '../middleware/auth';
import { optionalAuth } from '../middleware/auth';
import { requireAdmin } from '../middleware/admin';
import { validate } from '../middleware/validate';
import { createReviewSchema } from '../validators/review.validator';
import {
  getProductReviews,
  createReview,
  deleteReview,
} from '../controllers/review.controller';

const router = Router();

router.get('/product/:productId', getProductReviews);
router.post('/', optionalAuth, validate(createReviewSchema), createReview);
router.delete('/:id', protect, requireAdmin, deleteReview);

export default router;
