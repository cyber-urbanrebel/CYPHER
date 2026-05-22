const escapeMap = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
};

const sanitizeString = (value) => value.replace(/[&<>"']/g, (char) => escapeMap[char]);

const deepSanitize = (input) => {
  if (typeof input === 'string') return sanitizeString(input);
  if (Array.isArray(input)) return input.map(deepSanitize);
  if (input && typeof input === 'object') {
    return Object.fromEntries(Object.entries(input).map(([key, value]) => [key, deepSanitize(value)]));
  }
  return input;
};

module.exports = { deepSanitize };
