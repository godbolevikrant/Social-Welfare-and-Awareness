import { Router } from 'express';
import * as c from '../controllers/volunteerController.js';
import { requireAuth, requireAdmin } from '../middleware/auth.js';
import { writeLimiter } from '../middleware/rateLimit.js';

export default Router()
  .get('/', c.list)
  .get('/contacts', requireAdmin, c.contacts)
  .post('/', writeLimiter, requireAuth, c.save);
