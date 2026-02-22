const express = require('express');
const router = express.Router();

// Almacenamiento en memoria
let posts = [
  { id: 1, title: 'Primer post', content: 'Contenido del primer post', author: 'Admin', date: new Date() },
  { id: 2, title: 'Segundo post', content: 'Contenido del segundo post', author: 'Admin', date: new Date() }
];

// GET - Obtener todos los posts
app.get('/api/posts', async (req, res) => {
  const posts = await db.Post.findAll();
  res.json(posts);
});
// POST crear post
router.post('/', (req, res) => {
  const { title, content, author } = req.body;

  if (!title || !content || !author) {
    return res.status(400).json({ error: 'Todos los campos son requeridos' });
  }

  const newPost = {
    id: posts.length + 1,
    title,
    content,
    author,
    date: new Date()
  };

  posts.push(newPost);
  res.status(201).json(newPost);
});

module.exports = router;