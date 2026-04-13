import { Router } from 'express';
import multer from 'multer';
import { searchKnowledge, uploadKnowledge } from '../controllers/knowledgeController.js';
import { asyncHandler } from '../middlewares/asyncHandler.js';

const knowledgeRoutes = Router();
const upload = multer({ storage: multer.memoryStorage() });

knowledgeRoutes.post('/search', asyncHandler(searchKnowledge));
knowledgeRoutes.post('/upload', upload.array('files', 20), asyncHandler(uploadKnowledge));

export default knowledgeRoutes;
