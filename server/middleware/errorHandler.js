import env from '../config/env.js';

export const notFound = (req, res) => res.status(404).json({ error: 'Route not found' });

export function errorHandler(err, req, res, next) {
  let status = err.status ?? 500;
  let message = err.message;
  if (err.name === 'ValidationError') { status = 400; message = Object.values(err.errors).map((e) => e.message).join('. '); }
  else if (err.name === 'CastError') { status = 400; message = 'Invalid value or id'; }
  else if (err.code === 11000) { status = 409; message = 'That email is already registered'; }
  if (status >= 500) { console.error(err); if (env.isProd) message = 'Server error'; }
  res.status(status).json({ error: message });
}
