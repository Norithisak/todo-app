const mongoose = require('mongoose');
const DatabaseProvider = require('./DatabaseProvider');
const Todo = require('./models/mongoModels');

class MongoDBProvider extends DatabaseProvider {
  async connect() {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB connected');
  }

  async getAll() {
    return Todo.find().sort({ createdAt: -1 }).lean();
  }

  async getById(id) {
    return Todo.findById(id).lean();
  }

  async create(data) {
    const todo = new Todo({
      title: data.title,
      description: data.description || '',
    });
    const saved = await todo.save();
    return saved.toObject();
  }

  async update(id, data) {
    const update = {};
    if (data.title !== undefined) update.title = data.title;
    if (data.description !== undefined) update.description = data.description;
    // HTML checkbox sends 'on' when checked; anything else means unchecked
    update.completed = data.completed === 'on' || data.completed === true;

    const updated = await Todo.findByIdAndUpdate(id, update, {
      new: true,
      runValidators: true,
    }).lean();
    return updated;
  }

  async delete(id) {
    await Todo.findByIdAndDelete(id);
  }
}

module.exports = MongoDBProvider;
