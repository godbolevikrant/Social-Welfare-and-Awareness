import { Router } from 'express';
import authRoutes from './authRoutes.js';
import issueRoutes from './issueRoutes.js';
import postRoutes from './postRoutes.js';
import eventRoutes from './eventRoutes.js';
import volunteerRoutes from './volunteerRoutes.js';
import { stats } from '../controllers/statsController.js';
import { mine } from '../controllers/issueController.js';
import * as contact from '../controllers/contactController.js';
import { requireAuth, requireAdmin } from '../middleware/auth.js';
import { authLimiter, writeLimiter } from '../middleware/rateLimit.js';

const router = Router();
router.get('/health', (req, res) => res.json({ ok: true }));
router.get('/stats', stats);
router.use('/auth', authLimiter, authRoutes);
router.use('/issues', issueRoutes);
router.get('/my-issues', requireAuth, mine);
router.use('/posts', postRoutes);
router.use('/events', eventRoutes);
router.use('/volunteers', volunteerRoutes);
router.post('/contact', writeLimiter, contact.send);
router.get('/messages', requireAdmin, contact.inbox);

export default router;
