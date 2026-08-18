import { Request, Response } from 'express';
import {
  getProducts,
  getProductBySlug as getBySlug,
  getFeaturedProducts,
  getNewArrivals,
  getSaleProducts,
  getRelatedProducts,
  searchProducts as search,
  createProduct as create,
  updateProduct as update,
  deleteProduct as remove,
} from '../services/product.service';
import { sendSuccess, sendCreated } from '../utils/apiResponse';

export async function getAllProducts(req: Request, res: Response) {
  const result = await getProducts(req.query);
  return sendSuccess(res, result.products, 'Products fetched', 200, result.meta);
}

export async function getProductBySlug(req: Request, res: Response) {
  const product = await getBySlug(req.params.slug as string);
  return sendSuccess(res, { product });
}

export async function getFeatured(req: Request, res: Response) {
  const products = await getFeaturedProducts();
  return sendSuccess(res, { products });
}

export async function getNewArrivalsCtrl(req: Request, res: Response) {
  const products = await getNewArrivals();
  return sendSuccess(res, { products });
}

export async function getSaleProductsCtrl(req: Request, res: Response) {
  const products = await getSaleProducts();
  return sendSuccess(res, { products });
}

export async function getRelated(req: Request, res: Response) {
  const products = await getRelatedProducts(
    req.params.id as string,
    req.query.categoryId as string
  );
  return sendSuccess(res, { products });
}

export async function searchProductsCtrl(req: Request, res: Response) {
  const products = await search(req.query.q as string);
  return sendSuccess(res, { products });
}

export async function createProduct(req: Request, res: Response) {
  const product = await create(req.body);
  return sendCreated(res, { product }, 'Product created');
}

export async function updateProduct(req: Request, res: Response) {
  const product = await update(req.params.id as string, req.body);
  return sendSuccess(res, { product }, 'Product updated');
}

export async function deleteProduct(req: Request, res: Response) {
  await remove(req.params.id as string);
  return sendSuccess(res, {}, 'Product deleted');
}