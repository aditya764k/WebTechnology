const multer = require('multer');

/**
 * Global Express error handler.
 * Must be registered LAST with app.use().
 */
// eslint-disable-next-line no-unused-vars
function errorMiddleware(err, req, res, next) {
  console.error('[Error]', err.message);

  // Multer-specific errors
  if (err instanceof multer.MulterError) {
    let message = 'File upload error.';
    if (err.code === 'LIMIT_FILE_SIZE') message = 'File too large. Maximum size is 5MB.';
    if (err.code === 'LIMIT_UNEXPECTED_FILE') message = err.field || 'Unexpected file field.';
    return res.status(400).json({ success: false, message });
  }

  // Express-validator errors (forwarded via next(err))
  if (err.type === 'validation') {
    return res.status(422).json({ success: false, message: 'Validation failed.', errors: err.errors });
  }

  // Application-level known errors (throw with .status set)
  const status  = err.status || 500;
  const message = err.message || 'Internal server error.';
  return res.status(status).json({ success: false, message });
}

module.exports = errorMiddleware;
