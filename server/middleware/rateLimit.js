import rateLimit from 'express-rate-limit';

const make = (limit) => rateLimit({ windowMs: 15 * 60 * 1000, limit, message: { error: 'Too many requests. Please try again later' } });
export const authLimiter = make(30);
export const writeLimiter = make(60);
