const ffmpeg = require('fluent-ffmpeg');
const { createCanvas } = require('canvas');
const fs = require('fs');
const path = require('path');
const JokeGenerator = require('./jokeGenerator');

class VideoGenerator {
  constructor() {
    this.jokeGen = new JokeGenerator();
    this.outputDir = './videos';
    this.framesDir = './frames';
    
    // Create directories if they don't exist
    if (!fs.existsSync(this.outputDir)) {
      fs.mkdirSync(this.outputDir);
    }
    if (!fs.existsSync(this.framesDir)) {
      fs.mkdirSync(this.framesDir);
    }
  }

  /**
   * Create a text image frame for the video
   * @param {string} text - Text to display
   * @param {string} outputPath - Path to save the image
   * @param {Object} options - Styling options
   */
  createTextFrame(text, outputPath, options = {}) {
    const width = options.width || 1080;
    const height = options.height || 1920;
    const canvas = createCanvas(width, height);
    const ctx = canvas.getContext('2d');

    // Background color
    const bgColor = options.bgColor || '#1a1a1a';
    ctx.fillStyle = bgColor;
    ctx.fillRect(0, 0, width, height);

    // Add a gradient overlay
    const gradient = ctx.createLinearGradient(0, 0, 0, height);
    gradient.addColorStop(0, 'rgba(255, 107, 107, 0.1)');
    gradient.addColorStop(1, 'rgba(107, 107, 255, 0.1)');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);

    // Text styling
    ctx.fillStyle = options.textColor || '#ffffff';
    ctx.font = options.fontSize || 'bold 80px Arial';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    // Word wrap function
    const maxWidth = width - 100;
    const lineHeight = 100;
    const words = text.split(' ');
    let line = '';
    let y = height / 2 - 200;

    words.forEach((word) => {
      const testLine = line + word + ' ';
      const metrics = ctx.measureText(testLine);
      if (metrics.width > maxWidth && line !== '') {
        ctx.fillText(line.trim(), width / 2, y);
        line = word + ' ';
        y += lineHeight;
      } else {
        line = testLine;
      }
    });
    ctx.fillText(line.trim(), width / 2, y);

    // Add emoji or decorative text
    ctx.font = 'bold 120px Arial';
    ctx.fillStyle = 'rgba(255, 200, 124, 0.8)';
    ctx.fillText('😂', width / 2, height / 2 + 300);

    // Save the canvas as an image
    const buffer = canvas.toBuffer('image/png');
    fs.writeFileSync(outputPath, buffer);
  }

  /**
   * Create a video from images
   * @param {Array} imagePaths - Array of image file paths
   * @param {string} outputPath - Output video file path
   * @param {number} duration - Duration per image in seconds
   */
  createVideoFromImages(imagePaths, outputPath, duration = 3) {
    return new Promise((resolve, reject) => {
      if (imagePaths.length === 0) {
        reject(new Error('No images provided'));
        return;
      }

      // Create a FFmpeg command
      let command = ffmpeg();

      // Add each image with duration
      imagePaths.forEach((imagePath) => {
        command = command.input(imagePath).duration(duration);
      });

      command
        .on('error', (err) => reject(err))
        .on('end', () => resolve(outputPath))
        .mergeToFile(outputPath, './temp');
    });
  }

  /**
   * Generate a video from a joke
   * @param {string} jokeText - The joke text
   * @param {string} fileName - Output file name
   */
  async generateJokeVideo(jokeText, fileName = 'joke_video.mp4') {
    try {
      console.log(`\n🎬 Generating video for: ${jokeText.substring(0, 50)}...`);

      // Create frame
      const framePath = path.join(this.framesDir, `frame_${Date.now()}.png`);
      this.createTextFrame(jokeText, framePath);

      // Create video from frame (repeat for 5 seconds)
      const outputPath = path.join(this.outputDir, fileName);
      // For simplicity, we'll use FFmpeg to create a video from the image
      await this.createVideoFromImages([framePath], outputPath, 5);

      console.log(`✅ Video created: ${outputPath}`);
      return outputPath;
    } catch (error) {
      console.error('Error generating video:', error.message);
      throw error;
    }
  }

  /**
   * Generate videos for multiple jokes
   * @param {number} count - Number of jokes
   * @param {string} category - Joke category
   */
  async generateMultipleJokeVideos(count = 3, category = 'Programming') {
    try {
      const jokes = await this.jokeGen.getMultipleJokes(count, category);
      const videos = [];

      for (let i = 0; i < jokes.length; i++) {
        const joke = jokes[i];
        const jokeText = this.jokeGen.formatJoke(joke);
        const fileName = `joke_${category}_${i + 1}.mp4`;
        const videoPath = await this.generateJokeVideo(jokeText, fileName);
        videos.push(videoPath);
      }

      console.log(`\n✅ All videos generated! Check the 'videos' folder.`);
      return videos;
    } catch (error) {
      console.error('Error generating videos:', error.message);
    }
  }
}

module.exports = VideoGenerator;
