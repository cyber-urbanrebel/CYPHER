const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const speakeasy = require('speakeasy');
const env = require('../config/env');

const users = [];
let nextUserId = 1;

const createTokens = (user) => ({
  accessToken: jwt.sign({ id: user.id, email: user.email }, env.jwtSecret, { expiresIn: '15m' }),
  refreshToken: jwt.sign({ id: user.id, email: user.email }, env.jwtRefreshSecret, { expiresIn: '7d' }),
});

const registerUser = async ({ email, password }) => {
  const exists = users.find((item) => item.email === email);
  if (exists) {
    const error = new Error('Email already exists');
    error.code = 409;
    throw error;
  }

  const passwordHash = await bcrypt.hash(password, 12);
  const user = {
    id: nextUserId++,
    email,
    passwordHash,
    twoFactorSecret: null,
    twoFactorEnabled: false,
    kycStatus: 'pending',
    createdAt: new Date().toISOString(),
  };
  users.push(user);
  return user;
};

const loginUser = async ({ email, password }) => {
  const user = users.find((item) => item.email === email);
  if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
    const error = new Error('Invalid credentials');
    error.code = 401;
    throw error;
  }

  return { user, ...createTokens(user) };
};

const enable2fa = (userId) => {
  const user = users.find((item) => item.id === userId);
  if (!user) {
    const error = new Error('User not found');
    error.code = 404;
    throw error;
  }

  const secret = speakeasy.generateSecret({
    name: `CYPHER (${user.email})`,
    issuer: 'CYPHER',
  });
  user.twoFactorSecret = secret.base32;

  return {
    secret: secret.base32,
    otpauthUrl: secret.otpauth_url,
  };
};

const verify2fa = ({ userId, token }) => {
  const user = users.find((item) => item.id === userId);
  if (!user || !user.twoFactorSecret) {
    const error = new Error('2FA not initialized');
    error.code = 400;
    throw error;
  }

  const isValid = speakeasy.totp.verify({
    secret: user.twoFactorSecret,
    encoding: 'base32',
    token,
    window: 1,
  });

  if (!isValid) {
    const error = new Error('Invalid 2FA token');
    error.code = 401;
    throw error;
  }

  user.twoFactorEnabled = true;
  return createTokens(user);
};

const getUserById = (userId) => users.find((item) => item.id === userId);

module.exports = {
  users,
  registerUser,
  loginUser,
  enable2fa,
  verify2fa,
  getUserById,
};
