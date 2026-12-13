// Request validation middleware for task routes.
const { isValidObjectId } = require('mongoose');
const HttpError = require('../utils/HttpError');

const FIELDS = ['title', 'description', 'isCompleted', 'dueDate'];

function checkTaskBody(body, { requireTitle }) {
  const errors = [];

  if (body === null || typeof body !== 'object' || Array.isArray(body)) {
    return ['request body must be a JSON object'];
  }

  const unknown = Object.keys(body).filter((key) => !FIELDS.includes(key));
  if (unknown.length) errors.push(`unknown field(s): ${unknown.join(', ')}`);

  if ('title' in body) {
    if (typeof body.title !== 'string' || body.title.trim() === '') {
      errors.push('title must be a non-empty string');
    } else if (body.title.trim().length > 100) {
      errors.push('title must be 100 characters or fewer');
    }
  } else if (requireTitle) {
    errors.push('title is required');
  }

  if ('description' in body && typeof body.description !== 'string') {
    errors.push('description must be a string');
  }

  if ('isCompleted' in body && typeof body.isCompleted !== 'boolean') {
    errors.push('isCompleted must be true or false');
  }

  if ('dueDate' in body && body.dueDate !== null) {
    const parsed = new Date(body.dueDate);
    if (typeof body.dueDate !== 'string' || Number.isNaN(parsed.getTime())) {
      errors.push('dueDate must be a valid date string, e.g. 2026-12-20');
    }
  }

  return errors;
}

// POST /api/tasks and PUT /api/tasks/:id -> title is required
const validateFullTask = (req, res, next) => {
  const errors = checkTaskBody(req.body, { requireTitle: true });
  if (errors.length) return next(new HttpError(400, 'Validation failed', errors));
  next();
};

// PATCH /api/tasks/:id -> any subset of fields, but at least one
const validatePartialTask = (req, res, next) => {
  const errors = checkTaskBody(req.body, { requireTitle: false });
  if (!errors.length && Object.keys(req.body).length === 0) {
    errors.push('provide at least one field to update');
  }
  if (errors.length) return next(new HttpError(400, 'Validation failed', errors));
  next();
};

// Ensures :id looks like a MongoDB ObjectId before querying.
const validateId = (req, res, next) => {
  if (!isValidObjectId(req.params.id)) {
    return next(new HttpError(400, `"${req.params.id}" is not a valid task id`));
  }
  next();
};

// Ensures ?completed is "true" or "false" when present.
const validateQuery = (req, res, next) => {
  const { completed } = req.query;
  if (completed !== undefined && completed !== 'true' && completed !== 'false') {
    return next(new HttpError(400, 'completed query must be "true" or "false"'));
  }
  next();
};

module.exports = { validateFullTask, validatePartialTask, validateId, validateQuery };
