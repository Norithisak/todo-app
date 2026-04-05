require('dotenv').config();

const app = require('./app');
const createDatabaseProvider = require('./lib/database/createDatabaseProvider');

const PORT = process.env.PORT || 3000;

(async () => {
  try {
    const db = await createDatabaseProvider();
    app.locals.db = db;

    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT} [DB: ${process.env.DB_TYPE}]`);
    });
  } catch (err) {
    console.error('Failed to start server:', err.message);
    process.exit(1);
  }
})();

process.on('unhandledRejection', (err) => {
  console.error('Unhandled rejection:', err);
  process.exit(1);
});
