const { deepSanitize } = require('../utils/sanitize');

const sanitizeMiddleware = (req, _res, next) => {
  if (req.body) req.body = deepSanitize(req.body);
  if (req.query) req.query = deepSanitize(req.query);
  next();
};

module.exports = sanitizeMiddleware;
