
import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import env from './config/env.js';
import routes from './routes/index.js';
import { notFound, errorHandler } from './middleware/errorHandler.js';

const app = express();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const uploadDir = path.join(__dirname, 'uploads');

if (env.isProd) app.set('trust proxy', 1);

app.use(helmet());

if (env.clientUrl) {
  app.use(cors({ origin: env.clientUrl }));
}

app.use(express.json({ limit: '20kb' }));

app.use((req, res, next) => {
  req.body ??= {};
  next();
});

// Serve uploaded images using absolute path
app.use('/uploads', express.static(uploadDir));

// API routes
app.use('/api', routes);

// Error handling
app.use(notFound);
app.use(errorHandler);

export default app;
