export class HttpError extends Error {
  constructor(status, message) { super(message); this.status = status; }
}
export const httpError = (status, message) => new HttpError(status, message);
// Throws 404 when a lookup found nothing
export const found = (doc, message = 'Not found') => { if (!doc) throw new HttpError(404, message); return doc; };
