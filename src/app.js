// Builds the Express application: middleware, routes and error handling.
const express = require('express');
const taskRoutes = require('./routes/task.routes');
const { notFound, errorHandler } = require('./middleware/errorHandler');

const app = express();

// 1. Parse incoming JSON bodies (rejects bodies over 100kb)
app.use(express.json({ limit: '100kb' }));

// Health check
app.get('/', (req, res) => {
  res.json({ success: true, message: 'To-Do REST API is running', docs: '/api/tasks' });
});

// 2. Feature routes
app.use('/api/tasks', taskRoutes);

// 3. Unknown routes -> 404, then the global error handler (always last)
app.use(notFound);
app.use(errorHandler);

module.exports = app;
