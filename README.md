# 🎭 Random Joke Generator with Video Creation

A complete **Random Joke Generator** that fetches jokes from **JokeAPI** and converts them into **short videos** for social media reels (Instagram Reels, TikTok, YouTube Shorts).

## ✨ Features

- 🎭 Fetch random jokes from multiple categories
- 🎬 **Generate short videos from jokes** (NEW!)
- 📱 Perfect for Instagram Reels, TikTok, YouTube Shorts
- 🎨 Beautiful text overlays with emojis
- 🌈 Gradient backgrounds and styling
- 🔄 Batch video generation
- 📡 RESTful API endpoints
- 💻 Easy-to-use CLI interface

## 🏷️ Supported Categories

- `Any` - Random joke from any category
- `General` - General jokes
- `Programming` - Programming/Developer jokes
- `Knock-Knock` - Knock-knock jokes
- `Dark` - Dark humor jokes

## 📦 Prerequisites

Before installation, you need:

1. **Node.js** (v14+) - Download from https://nodejs.org/
2. **FFmpeg** - For video generation
   - **Windows**: Download from https://ffmpeg.org/download.html
   - **Mac**: `brew install ffmpeg`
   - **Linux**: `sudo apt-get install ffmpeg`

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

### Option 1: Generate Videos via CLI

```bash
npm run generate-video
```

This will:
- Fetch 3 programming jokes
- Create a beautiful video for each joke
- Save videos in the `./videos` folder

### Option 2: Use the API Server

Start the server:
```bash
npm run server
```

Then use these endpoints:

#### Generate a single video
```bash
curl "http://localhost:3000/api/generate-video?category=Programming"
```

Response:
```json
{
  "success": true,
  "videoUrl": "/videos/joke_1625097600000.mp4",
  "message": "Video generated successfully!"
}
```

#### Generate multiple videos
```bash
curl "http://localhost:3000/api/generate-videos?count=5&category=General"
```

#### List all videos
```bash
curl "http://localhost:3000/api/videos"
```

Response:
```json
{
  "success": true,
  "count": 3,
  "videos": [
    "/videos/joke_programming_1.mp4",
    "/videos/joke_programming_2.mp4",
    "/videos/joke_programming_3.mp4"
  ]
}
```

### Option 3: Get Jokes Only (No Video)

```bash
curl "http://localhost:3000/api/joke?category=Programming"
```

## 📁 Project Structure

```
joke-generator/
├── index.js                 # CLI joke generator
├── jokeGenerator.js         # Core JokeGenerator class
├── videoGenerator.js        # Video generation class (NEW!)
├── generateVideos.js        # Standalone video generator
├── app.js                   # Express.js API server
├── package.json             # Dependencies
├── videos/                  # Generated videos (created automatically)
├── frames/                  # Temporary frame images (created automatically)
└── README.md                # This file
```

## 📱 Video Specifications

- **Resolution**: 1080x1920 (Portrait - Perfect for Reels)
- **Duration**: 5 seconds per joke
- **Format**: MP4 (Compatible with all platforms)
- **Styling**: Dark background with gradient overlay
- **Font**: Bold Arial with high contrast
- **Emoji**: 😂 for fun appeal

## 🎨 Customization

Edit `videoGenerator.js` to customize:

```javascript
// Change background color
const bgColor = '#000000'; // Black

// Change text color
const textColor = '#FFFFFF'; // White

// Change font size
const fontSize = 'bold 80px Arial';

// Change video duration
const duration = 5; // seconds
```

## 📤 Upload to Social Media

**Videos are in the `./videos` folder**

1. **Instagram Reels**:
   - Upload MP4 files directly
   - Use hashtags: #jokes #comedy #programming

2. **TikTok**:
   - Upload MP4 files
   - Add captions and music
   - Hashtags: #jokes #funny #reels

3. **YouTube Shorts**:
   - Upload videos (15-60 seconds)
   - Add descriptions with timestamps

## 🔧 Dependencies

- **axios** - HTTP requests
- **express** - Web framework
- **fluent-ffmpeg** - Video creation
- **canvas** - Image generation
- **nodemon** - Development tool

## 🐛 Troubleshooting

**FFmpeg not found error:**
```bash
# Windows (using Chocolatey)
choco install ffmpeg

# Mac
brew install ffmpeg

# Linux
sudo apt-get install ffmpeg
```

**Canvas installation error:**
```bash
# Make sure you have build tools
npm install --build-from-source
```

## 📚 JokeAPI Documentation

Learn more at: https://jokeapi.dev/

## 📝 License

MIT License - Free to use for personal and commercial projects

## 🎉 Have Fun!

Create hilarious reels and share them with your audience! 🚀
