import Issue from '../models/Issue.js';
import { CATEGORIES, STATUSES } from '../config/constants.js';
import { classify } from '../services/classify.js';
import { found } from '../utils/httpError.js';
import { pick } from '../utils/pick.js';
import { escapeRegex } from '../utils/escapeRegex.js';
import { mutate } from '../utils/mutate.js';

export async function list(req, res) {
  const { category, status, q } = req.query;
  const filter = {};
  if (CATEGORIES.includes(category)) filter.category = category;
  if (STATUSES.includes(status)) filter.status = status;
  if (typeof q === 'string' && q) filter.area = new RegExp(escapeRegex(q.slice(0, 50)), 'i');
  const limit = Math.min(Number(req.query.limit) || 100, 100);
  const page = Math.max(Number(req.query.page) || 1, 1);
  res.json(await Issue.find(filter).sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit));
}

export const mine = async (req, res) =>
  res.json(await Issue.find({ user: req.user.id }).sort({ createdAt: -1 }));

export const getOne = async (req, res) => res.json(found(await Issue.findById(req.params.id)));


export async function create(req, res) {
  const data = pick(req.body, [
    'title',
    'description',
    'area',
    'category'
  ]);

  // Automatically detect category using AI
  data.category ||= await classify(
    `${data.title} ${data.description}`
  );

  // Save uploaded image path
  data.image = req.file
    ? `/uploads/issues/${req.file.filename}`
    : '';

  const issue = await Issue.create({
    ...data,
    user: req.user.id
  });

  res.status(201).json(issue);
}


export const support = async (req, res) =>
  res.json(found(await mutate(Issue, req.params.id, { $addToSet: { supporters: req.user.id } })));

export const comment = async (req, res) =>
  res.json(found(await mutate(Issue, req.params.id, { $push: { comments: { name: req.user.name, body: req.body.body } } })));

export const setStatus = async (req, res) =>
  res.json(found(await mutate(Issue, req.params.id, { status: req.body.status })));

export const remove = async (req, res) => {
  found(await Issue.findByIdAndDelete(req.params.id));
  res.json({ ok: true });
};
