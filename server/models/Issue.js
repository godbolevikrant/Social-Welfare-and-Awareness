
import mongoose from 'mongoose';
import { CATEGORIES, STATUSES } from '../config/constants.js';
import { text, people, counted } from './helpers.js';

const comment = new mongoose.Schema(
  { name: String, body: text(500) },
  { timestamps: true }
);

const schema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true
  },

  title: text(100),
  description: text(1000),
  area: text(100),

  category: {
    type: String,
    enum: CATEGORIES,
    index: true
  },

  // Uploaded issue image
  image: {
    type: String,
    default: ''
  },

  status: {
    type: String,
    enum: STATUSES,
    default: 'Reported',
    index: true
  },

  supporters: people,
  comments: [comment],

}, counted('supporters'));

export default mongoose.model('Issue', schema);
