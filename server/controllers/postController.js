import Post from '../models/Post.js';
import { pick } from '../utils/pick.js';

export const list = async (req, res) => res.json(await Post.find().sort({ createdAt: -1 }));
export const create = async (req, res) => res.status(201).json(await Post.create(pick(req.body, ['title', 'body'])));
