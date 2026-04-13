import cors from 'cors';
import express from 'express';
import swaggerUi from 'swagger-ui-express';
import { appConfig } from './config/env.js';
import { swaggerSpec } from './config/swagger.js';
import { globalErrorHandler, notFoundHandler } from './middlewares/errorHandler.js';
import apiRoutes from './routes/index.js';

const app = express();

app.use(
  cors({
    origin: appConfig.frontendOrigin,
  }),
);
app.use(express.json());

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
app.use('/api', apiRoutes);

app.use(notFoundHandler);
app.use(globalErrorHandler);

export default app;
