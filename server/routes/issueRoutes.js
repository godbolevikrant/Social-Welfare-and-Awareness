
import { Router } from 'express';
import * as c from '../controllers/issueController.js';
import { requireAuth, requireAdmin } from '../middleware/auth.js';
import { writeLimiter } from '../middleware/rateLimit.js';
import upload from '../middleware/upload.js';

export default Router()
  .get('/', c.list)
  .post(
    '/',
    writeLimiter,
    requireAuth,
    upload.single('image'),
    c.create
  )
  .get('/:id', c.getOne)
  .post('/:id/support', requireAuth, c.support)
  .post('/:id/comments', writeLimiter, requireAuth, c.comment)
  .patch('/:id', requireAdmin, c.setStatus)
  .delete('/:id', requireAdmin, c.remove);
