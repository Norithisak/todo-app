const express = require('express');
const router = express.Router();

/** Normalize a todo record so templates can always use {{id}}. */
function normalize(todo) {
  if (!todo) return todo;
  return { ...todo, id: String(todo._id || todo.id) };
}

// GET /todos — list all todos
router.get('/', async (req, res, next) => {
  try {
    const todos = (await req.app.locals.db.getAll()).map(normalize);
    res.render('todos/index', {
      title: 'All Todos',
      todos,
      hasTodos: todos.length > 0,
    });
  } catch (err) {
    next(err);
  }
});

// GET /todos/new — render create form
router.get('/new', (_req, res) => {
  res.render('todos/new', { title: 'New Todo' });
});

// POST /todos — create a todo
router.post('/', async (req, res, next) => {
  try {
    const { title, description } = req.body;
    if (!title || !title.trim()) {
      return res.render('todos/new', {
        title: 'New Todo',
        error: 'Title is required.',
        values: req.body,
      });
    }
    await req.app.locals.db.create({ title: title.trim(), description: (description || '').trim() });
    res.redirect('/todos');
  } catch (err) {
    next(err);
  }
});

// GET /todos/:id — view a single todo
router.get('/:id', async (req, res, next) => {
  try {
    const todo = normalize(await req.app.locals.db.getById(req.params.id));
    if (!todo) return res.status(404).render('error', { title: 'Not Found', message: 'Todo not found.' });
    res.render('todos/show', { title: todo.title, todo });
  } catch (err) {
    next(err);
  }
});

// GET /todos/:id/edit — render edit form
router.get('/:id/edit', async (req, res, next) => {
  try {
    const todo = normalize(await req.app.locals.db.getById(req.params.id));
    if (!todo) return res.status(404).render('error', { title: 'Not Found', message: 'Todo not found.' });
    res.render('todos/edit', { title: 'Edit Todo', todo });
  } catch (err) {
    next(err);
  }
});

// POST /todos/:id — update a todo (HTML forms only support GET/POST)
router.post('/:id', async (req, res, next) => {
  try {
    const { title, description, completed } = req.body;
    if (!title || !title.trim()) {
      const todo = normalize(await req.app.locals.db.getById(req.params.id));
      return res.render('todos/edit', {
        title: 'Edit Todo',
        error: 'Title is required.',
        todo,
      });
    }
    await req.app.locals.db.update(req.params.id, {
      title: title.trim(),
      description: (description || '').trim(),
      completed,
    });
    res.redirect(`/todos/${req.params.id}`);
  } catch (err) {
    next(err);
  }
});

// POST /todos/:id/delete — delete a todo
router.post('/:id/delete', async (req, res, next) => {
  try {
    await req.app.locals.db.delete(req.params.id);
    res.redirect('/todos');
  } catch (err) {
    next(err);
  }
});

module.exports = router;
