// Builds the Express application: middleware first, then routes, then the
// error handler LAST. (Order matters in Express: requests flow top to bottom.)

import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { rateLimit } from 'express-rate-limit';
import { config } from './config';
import { authRouter } from './routes/auth';
import { landlordRouter } from './routes/landlord';
import { adminRouter } from './routes/admin';
import { roomsRouter } from './routes/rooms';
import { errorHandler } from './middleware/errorHandler';

export const app = express();

// Security headers on every response (CLAUDE.md section 9). For example, it hides that the
// server runs Express and stops browsers from guessing a file's type.
app.use(helmet());

// CORS: only our own frontend may call this API from a browser.
app.use(cors({ origin: config.clientOrigin }));

// Parse JSON request bodies into req.body. 100 KB is plenty for forms; a bigger body is refused.
app.use(express.json({ limit: '100kb' }));

// Rate limiting: a counter per internet address that resets every 15 minutes. When the
// counter is full, the API answers 429 "Too many requests" instead of doing the work.
// The message uses the same { message } shape as every other error, so the website shows it.
//
// NOTE FOR DEPLOYMENT: behind a hosting proxy (Nginx, a cloud load balancer), the server sees
// the proxy's address for everybody. Before going live we must add: app.set('trust proxy', 1).
function limiter(max: number) {
  return rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: max,
    standardHeaders: 'draft-7', // tells the browser how many requests are left
    legacyHeaders: false,
    message: { message: 'Too many requests. Please wait a few minutes and try again.' },
  });
}

// Every API request, in total.
app.use('/api', limiter(config.rateLimitApiMax));
// Asking for a login code is the most abusable action (it will send a real SMS), so it gets
// its own, tighter limit. Guessing a code is already limited per phone number (5 tries).
app.use('/api/auth/request-otp', limiter(config.rateLimitOtpMax));

app.get('/api/health', (_req, res) => {
  res.json({ ok: true });
});

app.use('/api/auth', authRouter);
app.use('/api/landlord', landlordRouter);
app.use('/api/admin', adminRouter);
app.use('/api/rooms', roomsRouter);

// Any /api/... URL we haven't defined.
app.use('/api', (_req, res) => {
  res.status(404).json({ message: 'Not found.' });
});

app.use(errorHandler);