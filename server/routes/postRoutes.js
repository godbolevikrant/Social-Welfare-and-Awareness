import { Router } from 'express';
import * as c from '../controllers/postController.js';
import { requireAdmin } from '../middleware/auth.js';

export default Router().get('/', c.list).post('/', requireAdmin, c.create);
