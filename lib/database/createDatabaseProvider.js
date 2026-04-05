const MongoDBProvider = require('./MongoDBProvider');
const SupabaseProvider = require('./SupabaseProvider');

/**
 * Factory function — reads DB_TYPE from the environment, instantiates the
 * matching DatabaseProvider, calls connect(), and returns the ready instance.
 *
 * Supported values for DB_TYPE:
 *   'mongodb'  → MongoDBProvider  (Mongoose / MongoDB Atlas)
 *   'supabase' → SupabaseProvider (Supabase / PostgreSQL)
 *
 * @returns {Promise<import('./DatabaseProvider')>}
 */
async function createDatabaseProvider() {
  const dbType = (process.env.DB_TYPE || '').toLowerCase().trim();

  let provider;

  switch (dbType) {
    case 'mongodb':
      provider = new MongoDBProvider();
      break;
    case 'supabase':
      provider = new SupabaseProvider();
      break;
    default:
      throw new Error(
        `Unknown DB_TYPE: "${process.env.DB_TYPE}". ` +
          'Set DB_TYPE to "mongodb" or "supabase" in your .env file.'
      );
  }

  await provider.connect();
  return provider;
}

module.exports = createDatabaseProvider;
