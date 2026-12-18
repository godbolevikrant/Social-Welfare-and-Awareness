import mongoose from 'mongoose';

export const text = (maxlength) => ({ type: String, required: true, trim: true, maxlength });
export const people = [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }];

// Sends "<field>Count" to clients instead of the list of user ids, and hides the owner
export const counted = (field) => ({
  timestamps: true,
  toJSON: { transform: (_, o) => { o[field + 'Count'] = o[field]?.length ?? 0; delete o[field]; delete o.user; return o; } },
});
