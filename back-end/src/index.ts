import app from './app.js';
import { appConfig } from './config/env.js';

app.listen(appConfig.port, () => {
  console.log(`Backend is running at http://localhost:${appConfig.port}`);
  console.log(`Swagger docs: http://localhost:${appConfig.port}/api-docs`);
});
