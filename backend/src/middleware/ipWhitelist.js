const env = require('../config/env');

const ipWhitelist = (req, res, next) => {
  if (!env.ipWhitelist.length) return next();
  const ip = req.ip || req.socket.remoteAddress;
  if (env.ipWhitelist.includes(ip)) return next();
  return res.status(403).json({ message: 'IP address not allowed' });
};

module.exports = ipWhitelist;
