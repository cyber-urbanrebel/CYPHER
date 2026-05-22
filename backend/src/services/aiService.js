const Anthropic = require('@anthropic-ai/sdk');
const env = require('../config/env');

const systemPrompt = 'You are CYPHER AI, a crypto trading advisor. Analyze markets, explain indicators, suggest strategies. Never give financial advice as fact.';

let client = null;
if (env.anthropicApiKey) {
  client = new Anthropic({ apiKey: env.anthropicApiKey });
}

const chatWithAdvisor = async ({ message, portfolio, marketData }) => {
  if (!client) {
    return {
      content: 'AI key not configured. Set ANTHROPIC_API_KEY to enable live Claude responses.',
      streamed: false,
    };
  }

  const response = await client.messages.create({
    model: 'claude-sonnet-4-5',
    max_tokens: 500,
    system: systemPrompt,
    messages: [
      {
        role: 'user',
        content: `Portfolio: ${JSON.stringify(portfolio)}\nMarketData: ${JSON.stringify(marketData)}\nMessage: ${message}`,
      },
    ],
  });

  const text = response.content?.[0]?.text || 'No response';
  return { content: text, streamed: false };
};

module.exports = { chatWithAdvisor, systemPrompt };
