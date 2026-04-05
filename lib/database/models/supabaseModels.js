/**
 * Supabase Todo model helpers.
 *
 * Supabase uses plain PostgreSQL — there is no ORM schema to define here.
 * Instead this module provides:
 *   1. The SQL DDL to create the todos table (run this once in your
 *      Supabase SQL editor before starting the app).
 *   2. A sanitize() helper that strips unknown fields so only valid
 *      columns are sent to the database.
 *
 * ── Create the table in Supabase ──────────────────────────────────────────
 *
 *   CREATE TABLE todos (
 *     id          uuid        PRIMARY KEY DEFAULT gen_random_uuid(),
 *     title       text        NOT NULL,
 *     description text        NOT NULL DEFAULT '',
 *     completed   boolean     NOT NULL DEFAULT false,
 *     created_at  timestamptz NOT NULL DEFAULT now(),
 *     updated_at  timestamptz NOT NULL DEFAULT now()
 *   );
 *
 *   -- Auto-update updated_at on every row update
 *   CREATE OR REPLACE FUNCTION set_updated_at()
 *   RETURNS TRIGGER AS $$
 *   BEGIN NEW.updated_at = now(); RETURN NEW; END;
 *   $$ LANGUAGE plpgsql;
 *
 *   CREATE TRIGGER todos_updated_at
 *   BEFORE UPDATE ON todos
 *   FOR EACH ROW EXECUTE PROCEDURE set_updated_at();
 *
 * ─────────────────────────────────────────────────────────────────────────
 */

/** Columns that may be supplied when inserting or updating a todo. */
const ALLOWED_FIELDS = ['title', 'description', 'completed'];

/**
 * Strip any keys not in ALLOWED_FIELDS so callers cannot accidentally
 * send internal columns (id, created_at, updated_at) to Supabase.
 *
 * @param {Record<string, unknown>} data
 * @returns {Record<string, unknown>}
 */
function sanitize(data) {
  return ALLOWED_FIELDS.reduce((acc, field) => {
    if (Object.prototype.hasOwnProperty.call(data, field)) {
      acc[field] = data[field];
    }
    return acc;
  }, {});
}

module.exports = { sanitize };
