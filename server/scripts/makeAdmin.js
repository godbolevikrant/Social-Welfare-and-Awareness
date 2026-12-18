// Usage: npm run make-admin -- you@example.com
import env from '../config/env.js';
import { connectDB, disconnectDB } from '../config/db.js';
import User from '../models/User.js';

await connectDB();
const email = process.argv[2]?.toLowerCase() ?? '';
const user = await User.findOneAndUpdate({ email }, { role: 'admin' });
console.log(user ? 'Done. Log out and log in again.' : 'No user with that email. Register first.');
await disconnectDB();
