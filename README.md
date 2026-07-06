# 🎭 Random Joke Generator

A simple and fun **Random Joke Generator** that fetches jokes from the **JokeAPI**. This project includes both a CLI tool and an Express.js API server.

## ✨ Features

- ✨ Fetch random jokes from multiple categories
- 🎭 Support for different joke types (single-part and two-part)
- 🚀 RESTful API endpoints
- 📝 Easy-to-use CLI interface
- ⚡ Built with Node.js and Express
- 🛡️ Error handling and validation

## 🏷️ Supported Categories

- `Any` - Random joke from any category
- `General` - General jokes
- `Programming` - Programming/Developer jokes
- `Knock-Knock` - Knock-knock jokes
- `Dark` - Dark humor jokes

## 📋 Installation

1. Clone the repository:
```bash
git clone https://github.com/7akshayp/joke-generator.git
cd joke-generator
```

2. Install dependencies:
```bash
npm install
```

## 🚀 Usage

### CLI Mode

Run the CLI joke generator:
```bash
npm start
```

Output example:
```
🎉 Welcome to the Joke Generator!

--- Single Random Joke ---
😂 Why do programmers prefer dark mode? Because light attracts bugs!

--- Multiple Programming Jokes ---
Joke 1:
🎭 Setup: Why did the developer go broke?
😂 Delivery: Because he lost his cache!
```

### API Server Mode

Start the Express.js server:
```bash
npm run server
```

The API will be available at `http://localhost:3000`

#### API Endpoints

**1. Get a single random joke**
```bash
curl "http://localhost:3000/api/joke?category=Programming"
```

Response:
```json
{
  "success": true,
  "joke": "Why did the programmer quit his job? Because he didn't get arrays.",
  "type": "single",
  "category": "Programming"
}
```

**2. Get multiple jokes**
```bash
curl "http://localhost:3000/api/jokes?count=3&category=General"
```

Response:
```json
{
  "success": true,
  "count": 3,
  "jokes": [
    {
      "joke": "Why don't scientists trust atoms? Because they make up everything!",
      "type": "single",
      "category": "General"
    }
  ]
}
```

**3. Get valid categories**
```bash
curl "http://localhost:3000/api/categories"
```

Response:
```json
{
  "success": true,
  "categories": ["Any", "General", "Programming", "Knock-Knock", "Dark"]
}
```

**4. Health check**
```bash
curl "http://localhost:3000/health"
```

## 📁 Project Structure

```
joke-generator/
├── index.js              # CLI entry point
├── jokeGenerator.js      # Core JokeGenerator class
├── app.js                # Express.js API server
├── package.json          # Node.js dependencies
└── README.md             # This file
```

## 🔧 Dependencies

- **axios** - HTTP client for API requests
- **express** - Web framework
- **nodemon** - Development tool for auto-reloading

## 📚 JokeAPI Documentation

This project uses the free [JokeAPI](https://jokeapi.dev/). Check their documentation for more details on available endpoints and categories.

## 💡 Examples

### Using as a Module

```javascript
const JokeGenerator = require('./jokeGenerator');

const jokeGen = new JokeGenerator();

// Get a single joke
const result = await jokeGen.getJoke('Programming');
if (result.success) {
  console.log(jokeGen.formatJoke(result.data));
}

// Get multiple jokes
const jokes = await jokeGen.getMultipleJokes(5, 'General');
jokes.forEach(joke => console.log(jokeGen.formatJoke(joke)));
```

## 🤝 Contributing

Feel free to fork this project and submit pull requests with improvements!

## 📄 License

MIT License - feel free to use this project for personal or commercial purposes.

## 🎉 Have Fun!

Enjoy the jokes! If you find a funny one, share it with your friends!
