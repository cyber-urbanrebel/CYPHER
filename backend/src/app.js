const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');
const env = require('./config/env');
const sanitizeMiddleware = require('./middleware/sanitize');
const ipWhitelist = require('./middleware/ipWhitelist');
const authRoutes = require('./routes/authRoutes');
const marketRoutes = require('./routes/marketRoutes');
const orderRoutes = require('./routes/orderRoutes');
const portfolioRoutes = require('./routes/portfolioRoutes');
const featureRoutes = require('./routes/featureRoutes');

const app = express();

app.use(helmet());
app.use(morgan('dev'));
app.use(express.json({ limit: '1mb' }));
app.use(sanitizeMiddleware);
app.use(ipWhitelist);
app.use(cors({
  origin(origin, callback) {
    if (!origin || env.corsWhitelist.includes(origin)) return callback(null, true);
    return callback(new Error('CORS not allowed'));
  },
  credentials: true,
}));

app.use(rateLimit({
  windowMs: 10 * 60 * 1000,
  limit: 100,
  standardHeaders: true,
  legacyHeaders: false,
}));

app.get('/health', (_req, res) => res.json({ ok: true, service: 'CYPHER backend' }));

app.use('/api/auth', authRoutes);
app.use('/api', marketRoutes);
app.use('/api', orderRoutes);
app.use('/api', portfolioRoutes);
app.use('/api', featureRoutes);

app.use((error, _req, res, _next) => {
  if (error.message === 'CORS not allowed') {
    return res.status(403).json({ message: error.message });
  }
  return res.status(500).json({ message: 'Internal server error' });
});

module.exports = app;
