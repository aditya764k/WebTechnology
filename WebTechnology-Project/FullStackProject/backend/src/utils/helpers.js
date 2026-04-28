const jwt = require('jsonwebtoken');
const { validationResult } = require('express-validator');

/**
 * Generate a short-lived access token (15 min).
 */
function generateAccessToken(payload) {
  return jwt.sign(payload, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '15m',
  });
}

/**
 * Generate a long-lived refresh token (7 days).
 */
function generateRefreshToken(payload) {
  return jwt.sign(payload, process.env.JWT_REFRESH_SECRET, {
    expiresIn: process.env.JWT_REFRESH_EXPIRES_IN || '7d',
  });
}

/**
 * Extract express-validator errors and throw a formatted validation error.
 * Call at the top of any controller that uses validators.
 */
function validateRequest(req) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const err = new Error('Validation failed.');
    err.type = 'validation';
    err.errors = errors.array().map(e => ({ field: e.path, message: e.msg }));
    throw err;
  }
}

/**
 * Build pagination metadata for list responses.
 */
function paginationMeta(total, page, limit) {
  return {
    total,
    page,
    limit,
    totalPages: Math.ceil(total / limit),
    hasNext: page * limit < total,
    hasPrev: page > 1,
  };
}

/**
 * Build the public image URL from a stored filename.
 */
function imageUrl(req, filename) {
  if (!filename) return null;
  // If already a full URL (external), return as-is
  if (filename.startsWith('http')) return filename;
  return `${req.protocol}://${req.get('host')}/uploads/${filename}`;
}

module.exports = { generateAccessToken, generateRefreshToken, validateRequest, paginationMeta, imageUrl };
