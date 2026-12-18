import Issue from '../models/Issue.js';
import Event from '../models/Event.js';

export async function stats(req, res) {
  const [total, resolved, events] = await Promise.all([
    Issue.countDocuments(), Issue.countDocuments({ status: 'Resolved' }), Event.countDocuments()]);
  res.json({ total, resolved, events });
}
