const express = require('express');
const rateLimit = require('express-rate-limit');
const Joi = require('joi');
const validate = require('../middleware/validate');
const authMiddleware = require('../middleware/auth');
const { registerUser, loginUser, enable2fa, verify2fa } = require('../services/authService');

const router = express.Router();

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 30,
  standardHeaders: true,
  legacyHeaders: false,
});

const registerSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().min(8).required(),
});

const verify2faSchema = Joi.object({
  token: Joi.string().length(6).required(),
});

router.post('/register', limiter, validate(registerSchema), async (req, res) => {
  try {
    const user = await registerUser(req.body);
    return res.status(201).json({
      id: user.id,
      email: user.email,
      kycStatus: user.kycStatus,
      createdAt: user.createdAt,
    });
  } catch (error) {
    return res.status(error.code || 500).json({ message: error.message });
  }
});

router.post('/login', limiter, validate(registerSchema), async (req, res) => {
  try {
    const { user, accessToken, refreshToken } = await loginUser(req.body);
    return res.json({
      user: {
        id: user.id,
        email: user.email,
        twoFactorEnabled: user.twoFactorEnabled,
      },
      accessToken,
      refreshToken,
    });
  } catch (error) {
    return res.status(error.code || 500).json({ message: error.message });
  }
});

router.post('/2fa/enable', limiter, authMiddleware, (req, res) => {
  try {
    const response = enable2fa(req.user.id);
    return res.json(response);
  } catch (error) {
    return res.status(error.code || 500).json({ message: error.message });
  }
});

router.post('/2fa/verify', limiter, authMiddleware, validate(verify2faSchema), (req, res) => {
  try {
    const tokens = verify2fa({ userId: req.user.id, token: req.body.token });
    return res.json(tokens);
  } catch (error) {
    return res.status(error.code || 500).json({ message: error.message });
  }
});

module.exports = router;
