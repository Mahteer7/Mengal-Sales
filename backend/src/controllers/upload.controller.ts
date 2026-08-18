import { Request, Response } from 'express';
import { uploadToCloudinary } from '../middleware/upload';
import { cloudinary } from '../config/cloudinary';
import { AppError } from '../middleware/errorHandler';
import { sendSuccess, sendCreated } from '../utils/apiResponse';

export async function uploadProductImage(req: Request, res: Response) {
  if (!req.file) throw new AppError('No image provided', 400);
  const url = await uploadToCloudinary(req.file.buffer, 'mengal-sales/products');
  return sendCreated(res, { url }, 'Image uploaded');
}

export async function uploadMultipleImages(req: Request, res: Response) {
  const files = req.files as Express.Multer.File[];
  if (!files || files.length === 0) throw new AppError('No images provided', 400);

  const urls = await Promise.all(
    files.map((file) => uploadToCloudinary(file.buffer, 'mengal-sales/products'))
  );
  return sendCreated(res, { urls }, 'Images uploaded');
}

export async function deleteImage(req: Request, res: Response) {
  const { publicId } = req.body;
  if (!publicId) throw new AppError('Public ID required', 400);
  await cloudinary.uploader.destroy(publicId);
  return sendSuccess(res, {}, 'Image deleted');
}