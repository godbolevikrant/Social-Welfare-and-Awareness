import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import env from './config/env.js';
import routes from './routes/index.js';
import { notFound, errorHandler } from './middleware/errorHandler.js';

const app = express();
if (env.isProd) app.set('trust proxy', 1);
app.use(helmet());
if (env.clientUrl) app.use(cors({ origin: env.clientUrl }));
app.use(express.json({ limit: '20kb' }));
app.use((req, res, next) => { req.body ??= {}; next(); });
app.use('/api', routes);
app.use(notFound);
app.use(errorHandler);

export default app;
