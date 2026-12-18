// Copies only the listed keys, so clients cannot set fields like role or status
export const pick = (obj, keys) => Object.fromEntries(keys.filter((k) => k in obj).map((k) => [k, obj[k]]));
