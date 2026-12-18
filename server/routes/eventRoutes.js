import { Router } from 'express';
import * as c from '../controllers/eventController.js';
import { requireAuth, requireAdmin } from '../middleware/auth.js';

export default Router().get('/', c.list).post('/', requireAdmin, c.create).post('/:id/join', requireAuth, c.join);
