const express = require('express');
const JokeGenerator = require('./jokeGenerator');
const VideoGenerator = require('./videoGenerator');
const path = require('path');
const fs = require('fs');

const app = express();
const jokeGen = new JokeGenerator();
const videoGen = new VideoGenerator();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use('/videos', express.static(path.join(__dirname, 'videos')));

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

// Route: Generate video for a single joke
app.get('/api/generate-video', async (req, res) => {
  try {
    const category = req.query.category || 'Programming';
    const result = await jokeGen.getJoke(category);

    if (!result.success) {
      return res.status(400).json({
        success: false,
        error: result.error
      });
    }

    const jokeText = jokeGen.formatJoke(result.data);
    const fileName = `joke_${Date.now()}.mp4`;
    const videoPath = await videoGen.generateJokeVideo(jokeText, fileName);

    res.json({
      success: true,
      videoUrl: `/videos/${fileName}`,
      message: 'Video generated successfully!'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Route: Generate multiple videos
app.get('/api/generate-videos', async (req, res) => {
  try {
    const count = parseInt(req.query.count) || 3;
    const category = req.query.category || 'Programming';

    const videos = await videoGen.generateMultipleJokeVideos(count, category);
    const videoUrls = videos.map(v => `/videos/${path.basename(v)}`);

    res.json({
      success: true,
      videos: videoUrls,
      message: `${count} videos generated successfully!`
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Route: List all generated videos
app.get('/api/videos', (req, res) => {
  try {
    const videosDir = path.join(__dirname, 'videos');
    const files = fs.readdirSync(videosDir).filter(f => f.endsWith('.mp4'));

    res.json({
      success: true,
      count: files.length,
      videos: files.map(f => `/videos/${f}`)
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'OK' });
});

// Home route
app.get('/', (req, res) => {
  res.send(`
    <h1>🎉 Joke Generator API with Video Generation</h1>
    <p>Available endpoints:</p>
    <ul>
      <li><a href="/api/joke?category=Programming">/api/joke?category=Programming</a></li>
      <li><a href="/api/jokes?count=3&category=General">/api/jokes?count=3&category=General</a></li>
      <li><a href="/api/categories">/api/categories</a></li>
      <li><a href="/api/generate-video?category=Programming">/api/generate-video?category=Programming</a> - Generate a single video</li>
      <li><a href="/api/generate-videos?count=3&category=General">/api/generate-videos?count=3&category=General</a> - Generate multiple videos</li>
      <li><a href="/api/videos">/api/videos</a> - List all videos</li>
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
  console.log(`GET /api/generate-video?category=Programming`);
  console.log(`GET /api/generate-videos?count=3&category=General`);
  console.log(`GET /api/videos`);
  console.log(`GET /health`);
});
