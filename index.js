require('dotenv').config();

const express = require('express');
const session = require('express-session');
const passport = require('./auth');

const { Author, Post } = require('./models');
const { isAuthenticated } = require('./middleware/authMiddleware');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.use(session({
  secret: 'secreto-super',
  resave: false,
  saveUninitialized: false
}));

app.use(passport.initialize());
app.use(passport.session());

/* ================= LOGIN ================= */

app.post('/login',
  passport.authenticate('local'),
  (req, res) => res.json({ message: 'Login exitoso' })
);

app.post('/logout', (req, res) => {
  req.logout(() => res.json({ message: 'Logout exitoso' }));
});

/* ================= HOME ================= */

app.get('/', (req, res) => {
  res.json({ message: 'Bienvenido a la API de Blog Posts' });
});

/* ================= AUTHORS ================= */

/* GET autores */
app.get('/api/authors', async (req, res) => {
  const authors = await Author.findAll();
  res.json(authors);
});

/* CREAR autor */
app.post('/api/authors', isAuthenticated, async (req, res) => {
  try {
    const author = await Author.create(req.body);
    res.status(201).json(author);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* EDITAR autor  */
app.put('/api/authors/:id', isAuthenticated, async (req, res) => {
  try {
    await Author.update(req.body, { where: { id: req.params.id } });
    res.json({ message: 'Autor actualizado' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* ELIMINAR autor */
app.delete('/api/authors/:id', isAuthenticated, async (req, res) => {
  try {
    await Author.destroy({ where: { id: req.params.id } });
    res.json({ message: 'Autor eliminado' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* ================= POSTS ================= */

/* GET posts */
app.get('/api/posts', async (req, res) => {
  const posts = await Post.findAll({
    include: Author
  });
  res.json(posts);
});

/* CREAR post  */
app.post('/api/posts', isAuthenticated, async (req, res) => {
  try {
    const post = await Post.create(req.body);
    res.status(201).json(post);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* EDITAR post */
app.put('/api/posts/:id', isAuthenticated, async (req, res) => {
  try {
    await Post.update(req.body, { where: { id: req.params.id } });
    res.json({ message: 'Post actualizado' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* ELIMINAR post */
app.delete('/api/posts/:id', isAuthenticated, async (req, res) => {
  try {
    await Post.destroy({ where: { id: req.params.id } });
    res.json({ message: 'Post eliminado' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* ================= START ================= */

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});