import { CATEGORIES } from '../config/constants.js';

const KEYWORDS = {
  Sanitation: /garbage|trash|waste|toilet|dirty/i,
  Drainage: /drain|sewer|sewage|water ?logging|blockage/i,
  Roads: /road|pothole|footpath/i,
  'Street lights': /street ?light|lamp|dark/i,
  Trees: /tree|plantation|shade/i,
};

// Keyword placeholder. Replace the body with an AI call later; it must return one of CATEGORIES.
export async function classify(text) {
  const match = Object.keys(KEYWORDS).find((c) => KEYWORDS[c].test(text));
  return match && CATEGORIES.includes(match) ? match : 'Other';
}
