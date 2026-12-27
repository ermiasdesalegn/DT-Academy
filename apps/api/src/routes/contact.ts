import { Router } from 'express';
import {
  getTelegramStatus,
  listContactMessages,
  postTelegramTest,
  setContactMessageHandled,
  submitContact,
} from '../controllers/contactController';
import { authMiddleware, requireRole } from '../middleware/auth';
import { asyncHandler } from '../middleware/asyncHandler';

export const contactRouter = Router();

const OFFICE = requireRole(['DIRECTOR', 'IT_ADMIN', 'MANAGER']);

contactRouter.post('/', asyncHandler(submitContact));
contactRouter.get('/messages', authMiddleware, OFFICE, asyncHandler(listContactMessages));
contactRouter.post('/messages/:id/handled', authMiddleware, OFFICE, asyncHandler(setContactMessageHandled));
contactRouter.get('/telegram', authMiddleware, OFFICE, asyncHandler(getTelegramStatus));
contactRouter.post('/telegram/test', authMiddleware, OFFICE, asyncHandler(postTelegramTest));
