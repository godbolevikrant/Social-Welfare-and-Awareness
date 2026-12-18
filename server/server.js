import env from './config/env.js';
import { connectDB, disconnectDB } from './config/db.js';
import app from './app.js';

await connectDB();
const server = app.listen(env.port, () => console.log(`API running on port ${env.port}`));

const shutdown = () => server.close(async () => { await disconnectDB(); process.exit(0); });
process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
