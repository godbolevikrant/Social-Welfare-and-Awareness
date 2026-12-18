import mongoose from 'mongoose';
import { text, people, counted } from './helpers.js';

export default mongoose.model('Event', new mongoose.Schema({
  title: text(120), place: text(120), details: text(1000),
  date: { type: Date, required: true },
  volunteers: people,
}, counted('volunteers')));
