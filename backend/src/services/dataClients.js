const { Pool } = require('pg');
const mongoose = require('mongoose');
const Redis = require('ioredis');
const env = require('../config/env');

let pgPool = null;
let redis = null;

const connectPostgres = () => {
  if (!env.postgresUrl) return null;
  if (!pgPool) pgPool = new Pool({ connectionString: env.postgresUrl, max: 5 });
  return pgPool;
};

const connectMongo = async () => {
  if (!env.mongodbUrl || mongoose.connection.readyState === 1) return mongoose.connection;
  await mongoose.connect(env.mongodbUrl, { serverSelectionTimeoutMS: 3000 });
  return mongoose.connection;
};

const connectRedis = () => {
  if (!env.redisUrl) return null;
  if (!redis) redis = new Redis(env.redisUrl, { maxRetriesPerRequest: 1 });
  return redis;
};

const connectDataStores = async () => {
  const results = { postgres: false, mongo: false, redis: false };

  try {
    if (connectPostgres()) results.postgres = true;
  } catch (_err) {}

  try {
    await connectMongo();
    results.mongo = Boolean(env.mongodbUrl);
  } catch (_err) {}

  try {
    if (connectRedis()) results.redis = true;
  } catch (_err) {}

  return results;
};

module.exports = { connectPostgres, connectMongo, connectRedis, connectDataStores };
