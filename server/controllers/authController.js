import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import env from '../config/env.js';
import User from '../models/User.js';
import { httpError } from '../utils/httpError.js';
import { pick } from '../utils/pick.js';

const session = (user) => ({
  token: jwt.sign({ id: user.id }, env.jwtSecret, { expiresIn: '7d' }),
  user: { name: user.name, role: user.role },
});

export async function register(req, res) {
  const { password, ...rest } = req.body;
  if (typeof password !== 'string' || password.length < 8 || password.length > 72)
    throw httpError(400, 'Password must be 8 to 72 characters');
  const user = await User.create({ ...pick(rest, ['name', 'email']), password: await bcrypt.hash(password, 10) });
  res.status(201).json(session(user));
}

export async function login(req, res) {
  const { email, password } = req.body;
  const user = typeof email === 'string' && await User.findOne({ email: email.toLowerCase() }).select('+password');
  if (!user || typeof password !== 'string' || !(await bcrypt.compare(password, user.password)))
    throw httpError(401, 'Email or password is incorrect');
  res.json(session(user));
}
