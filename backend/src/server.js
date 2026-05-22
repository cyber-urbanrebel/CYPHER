const http = require('http');
const { Server } = require('socket.io');
const app = require('./app');
const env = require('./config/env');
const { getOrderBook } = require('./services/tradingEngine');
const { startBinanceBridge } = require('../../websockets/binanceBridge');
const { connectDataStores } = require('./services/dataClients');

const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: env.corsWhitelist,
    methods: ['GET', 'POST'],
  },
});

const subscriptions = new Map();
const emitFill = (trade) => io.emit('trade:new', { ...trade, side: 'match', time: trade.executedAt });
app.set('emitFill', emitFill);

io.on('connection', (socket) => {
  socket.on('subscribe:ticker', ({ pair }) => {
    socket.join(`ticker:${pair}`);
    subscriptions.set(socket.id, { ...(subscriptions.get(socket.id) || {}), ticker: pair });
  });

  socket.on('subscribe:orderbook', ({ pair }) => {
    socket.join(`orderbook:${pair}`);
    socket.emit('orderbook:update', getOrderBook(pair));
  });

  socket.on('subscribe:trades', ({ pair }) => {
    socket.join(`trades:${pair}`);
  });

  socket.on('disconnect', () => {
    subscriptions.delete(socket.id);
  });
});

startBinanceBridge(io);

connectDataStores().then((status) => {
  process.stdout.write(`Data stores => ${JSON.stringify(status)}\n`);
});

server.listen(env.port, () => {
  process.stdout.write(`CYPHER backend running on :${env.port}\n`);
});
