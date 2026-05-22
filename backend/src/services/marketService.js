const marketPairs = [
  { pair: 'BTCUSDT', price: 65000, change: 2.2, volume: 12345 },
  { pair: 'ETHUSDT', price: 3200, change: -0.8, volume: 84567 },
  { pair: 'SOLUSDT', price: 145, change: 3.9, volume: 54122 },
];

const listMarkets = ({ search }) => {
  if (!search) return marketPairs;
  const term = search.toUpperCase();
  return marketPairs.filter((item) => item.pair.includes(term));
};

const getMarketByPair = (pair) => marketPairs.find((item) => item.pair === pair.toUpperCase());

module.exports = { listMarkets, getMarketByPair };
