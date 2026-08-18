import { Request, Response } from 'express';
import {
  getProductReviews as getReviews,
  createReview as create,
  deleteReview as remove,
} from '../services/review.service';
import { sendSuccess, sendCreated } from '../utils/apiResponse';

export async function getProductReviews(req: Request, res: Response) {
  const result = await getReviews(req.params.productId as string, req.query);
  return sendSuccess(res, result);
}

export async function createReview(req: Request, res: Response) {
  const review = await create(req.body, req.user?.id);
  return sendCreated(res, { review }, 'Review submitted');
}

export async function deleteReview(req: Request, res: Response) {
  await remove(req.params.id as string);
  return sendSuccess(res, {}, 'Review deleted');
}