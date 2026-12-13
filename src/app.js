// Builds the Express application: middleware, routes and error handling.
const express = require('express');
const morgan = require('morgan');
const taskRoutes = require('./routes/task.routes');
const { notFound, errorHandler } = require('./middleware/errorHandler');

const app = express();

// 1. Parse incoming JSON bodies (rejects bodies over 100kb)
app.use(express.json({ limit: '100kb' }));

// 2. Log each request to the console (method, path, status, time)
if (process.env.NODE_ENV !== 'test') app.use(morgan('dev'));

// Health check
app.get('/', (req, res) => {
  res.json({ success: true, message: 'To-Do REST API is running', docs: '/api/tasks' });
});

// 3. Feature routes
app.use('/api/tasks', taskRoutes);

// 4. Unknown routes -> 404, then the global error handler (always last)
app.use(notFound);
app.use(errorHandler);

module.exports = app;
