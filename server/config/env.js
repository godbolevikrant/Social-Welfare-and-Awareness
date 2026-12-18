import 'dotenv/config';

const { MONGO_URI, JWT_SECRET, PORT, NODE_ENV, CLIENT_URL } = process.env;
for (const [name, value] of Object.entries({ MONGO_URI, JWT_SECRET }))
  if (!value) throw new Error(`Missing ${name} in .env`);

const isProd = NODE_ENV === 'production';
if (isProd && (JWT_SECRET.length < 32 || JWT_SECRET.includes('change-this')))
  throw new Error('Set a long random JWT_SECRET for production');

export default { mongoUri: MONGO_URI, jwtSecret: JWT_SECRET, port: Number(PORT) || 5000, clientUrl: CLIENT_URL, isProd };
