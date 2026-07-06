const express = require('express');
const JokeGenerator = require('./jokeGenerator');

const app = express();
const jokeGen = new JokeGenerator();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Route: Get a random joke
app.get('/api/joke', async (req, res) => {
  const category = req.query.category || 'Any';
  const result = await jokeGen.getJoke(category);

  if (result.success) {
    res.json({
      success: true,
      joke: jokeGen.formatJoke(result.data),
      type: result.data.type,
      category: result.data.category
    });
  } else {
    res.status(400).json({
      success: false,
      error: result.error
    });
  }
});

// Route: Get multiple jokes
app.get('/api/jokes', async (req, res) => {
  const count = parseInt(req.query.count) || 5;
  const category = req.query.category || 'Any';

  if (count > 20) {
    return res.status(400).json({
      success: false,
      error: 'Maximum 20 jokes per request'
    });
  }

  const jokes = await jokeGen.getMultipleJokes(count, category);
  res.json({
    success: true,
    count: jokes.length,
    jokes: jokes.map(j => ({
      joke: jokeGen.formatJoke(j),
      type: j.type,
      category: j.category
    }))
  });
});

// Route: Get valid categories
app.get('/api/categories', (req, res) => {
  res.json({
    success: true,
    categories: jokeGen.validCategories
  });
});

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'OK' });
});

// Home route
app.get('/', (req, res) => {
  res.send(`
    <h1>🎉 Joke Generator API</h1>
    <p>Available endpoints:</p>
    <ul>
      <li><a href="/api/joke?category=Programming">/api/joke?category=Programming</a></li>
      <li><a href="/api/jokes?count=3&category=General">/api/jokes?count=3&category=General</a></li>
      <li><a href="/api/categories">/api/categories</a></li>
      <li><a href="/health">/health</a></li>
    </ul>
  `);
});

// Start server
app.listen(PORT, () => {
  console.log(`🎉 Joke Generator API running on http://localhost:${PORT}`);
  console.log(`\nAvailable endpoints:\n`);
  console.log(`GET /api/joke?category=Programming`);
  console.log(`GET /api/jokes?count=5&category=General`);
  console.log(`GET /api/categories`);
  console.log(`GET /health`);
});
