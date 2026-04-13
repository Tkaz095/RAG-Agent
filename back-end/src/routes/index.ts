import { Router } from 'express';
import chatRoutes from './chatRoutes.js';
import knowledgeRoutes from './knowledgeRoutes.js';

const apiRoutes = Router();

apiRoutes.use('/chat', chatRoutes);
apiRoutes.use('/knowledge', knowledgeRoutes);

export default apiRoutes;
