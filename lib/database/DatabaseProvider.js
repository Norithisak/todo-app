/**
 * DatabaseProvider — abstract base class (interface contract).
 *
 * Every concrete provider (MongoDB, Supabase, …) must extend this class
 * and override all methods below.  Calling any unimplemented method throws
 * at runtime so missing implementations surface immediately.
 */
class DatabaseProvider {
  /** Establish the database connection.  Called once at startup. */
  async connect() {
    throw new Error('DatabaseProvider.connect() is not implemented');
  }

  /** Return all todo records, newest first. */
  async getAll() {
    throw new Error('DatabaseProvider.getAll() is not implemented');
  }

  /**
   * Return a single todo by its unique identifier.
   * @param {string} id
   */
  async getById(id) {
    throw new Error('DatabaseProvider.getById() is not implemented');
  }

  /**
   * Insert a new todo and return the saved record.
   * @param {{ title: string, description?: string }} data
   */
  async create(data) {
    throw new Error('DatabaseProvider.create() is not implemented');
  }

  /**
   * Update a todo by id and return the updated record.
   * @param {string} id
   * @param {{ title?: string, description?: string, completed?: boolean }} data
   */
  async update(id, data) {
    throw new Error('DatabaseProvider.update() is not implemented');
  }

  /**
   * Delete a todo by id.
   * @param {string} id
   */
  async delete(id) {
    throw new Error('DatabaseProvider.delete() is not implemented');
  }
}

module.exports = DatabaseProvider;
