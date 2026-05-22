const dotenv = require('dotenv');

dotenv.config();

const env = {
  port: Number(process.env.PORT || 4000),
  jwtSecret: process.env.JWT_SECRET || 'dev-access-secret',
  jwtRefreshSecret: process.env.JWT_REFRESH_SECRET || 'dev-refresh-secret',
  postgresUrl: process.env.POSTGRES_URL || '',
  mongodbUrl: process.env.MONGODB_URL || '',
  redisUrl: process.env.REDIS_URL || '',
  anthropicApiKey: process.env.ANTHROPIC_API_KEY || '',
  binanceWsUrl: process.env.BINANCE_WS_URL || 'wss://stream.binance.com:9443/ws',
  corsWhitelist: (process.env.CORS_WHITELIST || 'http://localhost:5173').split(',').map((item) => item.trim()),
  ipWhitelist: (process.env.IP_WHITELIST || '').split(',').map((item) => item.trim()).filter(Boolean),
};

module.exports = env;
