import { Request, Response } from 'express';
import {
  getAllCategories as getAll,
  getCategoryBySlug as getBySlug,
  createCategory as create,
  updateCategory as update,
  deleteCategory as remove,
} from '../services/category.service';
import { sendSuccess, sendCreated } from '../utils/apiResponse';

export async function getAllCategories(req: Request, res: Response) {
  const categories = await getAll();
  return sendSuccess(res, { categories });
}

export async function getCategoryBySlug(req: Request, res: Response) {
  const category = await getBySlug(req.params.slug as string);
  return sendSuccess(res, { category });
}

export async function createCategory(req: Request, res: Response) {
  const category = await create(req.body);
  return sendCreated(res, { category }, 'Category created');
}

export async function updateCategory(req: Request, res: Response) {
  const category = await update(req.params.id as string, req.body);
  return sendSuccess(res, { category }, 'Category updated');
}

export async function deleteCategory(req: Request, res: Response) {
  await remove(req.params.id as string);
  return sendSuccess(res, {}, 'Category deleted');
}