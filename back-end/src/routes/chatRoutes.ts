import { Router } from 'express';
import { chat } from '../controllers/chatController.js';
import { asyncHandler } from '../middlewares/asyncHandler.js';

const chatRoutes = Router();

chatRoutes.post('/', asyncHandler(chat));

export default chatRoutes;
