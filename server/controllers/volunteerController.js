import Volunteer from '../models/Volunteer.js';
import { pick } from '../utils/pick.js';

// The public list leaves out phone numbers
export const list = async (req, res) =>
  res.json(await Volunteer.find().select('name area skills').sort({ createdAt: -1 }));

export const contacts = async (req, res) =>
  res.json(await Volunteer.find().select('name phone area').sort({ createdAt: -1 }));

// Registering again updates the same entry
export const save = async (req, res) =>
  res.json(await Volunteer.findOneAndUpdate(
    { user: req.user.id },
    { ...pick(req.body, ['phone', 'area', 'skills']), name: req.user.name },
    { upsert: true, new: true, runValidators: true, setDefaultsOnInsert: true }));
