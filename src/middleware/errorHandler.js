// 404 handler for routes that do not exist, and the global error handler.
const HttpError = require('../utils/HttpError');

const notFound = (req, res, next) => {
  next(new HttpError(404, `Route ${req.method} ${req.originalUrl} not found`));
};

// eslint-disable-next-line no-unused-vars
const errorHandler = (err, req, res, next) => {
  let status = err.status || err.statusCode || 500;
  let message = err.message;
  let details = err.details;

  // Malformed JSON caught by express.json()
  if (err.type === 'entity.parse.failed') {
    status = 400;
    message = 'Request body contains invalid JSON';
  }

  // Mongoose schema validation and bad casts
  if (err.name === 'ValidationError') {
    status = 400;
    message = 'Validation failed';
    details = Object.values(err.errors).map((e) => e.message);
  }
  if (err.name === 'CastError') {
    status = 400;
    message = `Invalid value for ${err.path}`;
  }

  // Anything else (database down, unexpected bug) -> clean 500.
  // The full error is logged on the server, never sent to the client.
  if (status >= 500) {
    console.error('[error]', err);
    status = 500;
    message = 'Internal Server Error';
    details = undefined;
  }

  res.status(status).json({
    success: false,
    error: { status, message, ...(details && { details }) },
  });
};

module.exports = { notFound, errorHandler };
