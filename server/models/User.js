import mongoose from 'mongoose';
import { ROLES } from '../config/constants.js';
import { text } from './helpers.js';

const schema = new mongoose.Schema({
  name: text(60),
  email: { ...text(120), lowercase: true, unique: true },
  password: { type: String, required: true, select: false },
  role: { type: String, enum: ROLES, default: 'member' },
}, { timestamps: true });

export default mongoose.model('User', schema);
