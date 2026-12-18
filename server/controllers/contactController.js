import Message from '../models/Message.js';
import { pick } from '../utils/pick.js';

export async function send(req, res) {
  await Message.create(pick(req.body, ['name', 'email', 'body']));
  res.status(201).json({ ok: true });
}
export const inbox = async (req, res) => res.json(await Message.find().sort({ createdAt: -1 }).limit(100));
