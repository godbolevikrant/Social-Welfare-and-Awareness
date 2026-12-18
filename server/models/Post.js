import mongoose from 'mongoose';
import { text } from './helpers.js';

export default mongoose.model('Post', new mongoose.Schema({ title: text(120), body: text(3000) }, { timestamps: true }));
