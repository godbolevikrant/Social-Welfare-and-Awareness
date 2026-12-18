import mongoose from 'mongoose';
import { text } from './helpers.js';

export default mongoose.model('Message', new mongoose.Schema({
  name: text(60), email: text(120), body: text(1000),
}, { timestamps: true }));
