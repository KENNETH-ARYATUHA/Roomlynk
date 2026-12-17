// The ONE place where every error becomes a JSON response.
// Express recognises an error handler by its 4 parameters (err, req, res, next).
// It must be registered LAST in app.ts.

import type { Request, Response, NextFunction } from 'express';
import { ZodError } from 'zod';
import { HttpError } from '../lib/errors';

// Express's own JSON reader (body-parser) reports problems with a "type" label.
function errorType(err: unknown): string | undefined {
  if (typeof err === 'object' && err !== null && 'type' in err && typeof err.type === 'string') return err.type;
  return undefined;
}

export function errorHandler(err: unknown, _req: Request, res: Response, _next: NextFunction) {
  // Bad input (e.g. phone number in the wrong format) -> 400 with a friendly message.
  if (err instanceof ZodError) {
    return res.status(400).json({ message: err.issues[0]?.message ?? 'Invalid request.' });
  }
  // Errors we threw on purpose.
  if (err instanceof HttpError) {
    return res.status(err.status).json({ message: err.message });
  }
  // Mistakes by the CLIENT, not bugs in our code: a body that is too big or not valid JSON.
  // They must not look like server crashes (500) or fill our logs with stack traces.
  const type = errorType(err);
  if (type === 'entity.too.large') {
    return res.status(413).json({ message: 'That request is too large.' });
  }
  if (type === 'entity.parse.failed') {
    return res.status(400).json({ message: 'The request body is not valid JSON.' });
  }
  // Anything else is a bug. Log it for us, but never show internals to the user.
  console.error(err);
  return res.status(500).json({ message: 'Something went wrong on our side. Please try again.' });
}