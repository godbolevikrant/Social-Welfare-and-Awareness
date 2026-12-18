import jwt from 'jsonwebtoken';
import env from '../config/env.js';
import User from '../models/User.js';
import { httpError } from '../utils/httpError.js';

export async function requireAuth(req, res, next) {
  const [scheme, token] = (req.get('authorization') ?? '').split(' ');
  if (scheme !== 'Bearer' || !token) throw httpError(401, 'Please log in');
  let id;
  try { ({ id } = jwt.verify(token, env.jwtSecret)); } catch { throw httpError(401, 'Your session has expired. Please log in again'); }
  req.user = await User.findById(id);
  if (!req.user) throw httpError(401, 'Please log in');
  next();
}

export const requireAdmin = [requireAuth, (req, res, next) => {
  if (req.user.role !== 'admin') throw httpError(403, 'Admins only');
  next();
}];
