import mongoose from 'mongoose';
import { text } from './helpers.js';

export default mongoose.model('Volunteer', new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
  name: text(60), phone: text(15), area: text(100), skills: text(200),
}, { timestamps: true }));
