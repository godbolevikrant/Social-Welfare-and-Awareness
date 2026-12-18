import Event from '../models/Event.js';
import { found } from '../utils/httpError.js';
import { pick } from '../utils/pick.js';
import { mutate } from '../utils/mutate.js';

export const list = async (req, res) => res.json(await Event.find().sort({ date: 1 }));
export const create = async (req, res) =>
  res.status(201).json(await Event.create(pick(req.body, ['title', 'place', 'details', 'date'])));
export const join = async (req, res) =>
  res.json(found(await mutate(Event, req.params.id, { $addToSet: { volunteers: req.user.id } })));
