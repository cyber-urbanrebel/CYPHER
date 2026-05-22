const { chatWithAdvisor, systemPrompt } = require('../backend/src/services/aiService');

module.exports = {
  systemPrompt,
  async advise({ message, portfolio, marketData }) {
    return chatWithAdvisor({ message, portfolio, marketData });
  },
};
