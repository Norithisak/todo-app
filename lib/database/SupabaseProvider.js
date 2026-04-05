const { createClient } = require('@supabase/supabase-js');
const DatabaseProvider = require('./DatabaseProvider');
const { sanitize } = require('./models/supabaseModels');

class SupabaseProvider extends DatabaseProvider {
  async connect() {
    this.client = createClient(
      process.env.SUPABASE_URL,
      process.env.SUPABASE_KEY
    );
    // Smoke-test the connection with a cheap query
    const { error } = await this.client.from('todos').select('id').limit(1);
    if (error) throw new Error(`Supabase connection failed: ${error.message}`);
    console.log('Supabase connected');
  }

  async getAll() {
    const { data, error } = await this.client
      .from('todos')
      .select('*')
      .order('created_at', { ascending: false });
    if (error) throw new Error(error.message);
    return data;
  }

  async getById(id) {
    const { data, error } = await this.client
      .from('todos')
      .select('*')
      .eq('id', id)
      .single();
    if (error) throw new Error(error.message);
    return data;
  }

  async create(data) {
    const { data: created, error } = await this.client
      .from('todos')
      .insert(sanitize(data))
      .select()
      .single();
    if (error) throw new Error(error.message);
    return created;
  }

  async update(id, data) {
    const clean = sanitize(data);
    // HTML checkbox sends 'on' when checked; anything else means unchecked
    clean.completed = data.completed === 'on' || data.completed === true;

    const { data: updated, error } = await this.client
      .from('todos')
      .update(clean)
      .eq('id', id)
      .select()
      .single();
    if (error) throw new Error(error.message);
    return updated;
  }

  async delete(id) {
    const { error } = await this.client.from('todos').delete().eq('id', id);
    if (error) throw new Error(error.message);
  }
}

module.exports = SupabaseProvider;
