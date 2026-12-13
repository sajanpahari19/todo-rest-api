// Entry point: loads environment variables, connects to MongoDB, starts the server.
require('dotenv').config();
const app = require('./app');
const connectDatabase = require('./config/database');

const PORT = process.env.PORT || 3000;

(async () => {
  try {
    await connectDatabase(process.env.MONGODB_URI);
    app.listen(PORT, () => {
      console.log(`[server] Listening on http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error('[server] Failed to start:', err.message);
    process.exit(1);
  }
})();

// Last line of defence for errors outside the request cycle.
process.on('unhandledRejection', (reason) => {
  console.error('[server] Unhandled rejection:', reason);
});
