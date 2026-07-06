const VideoGenerator = require('./videoGenerator');

(async () => {
  const videoGen = new VideoGenerator();

  console.log('🎬 Joke Video Generator\n');
  console.log('Generating 3 programming joke videos...\n');

  try {
    await videoGen.generateMultipleJokeVideos(3, 'Programming');
    console.log('\n📁 Videos saved in ./videos folder');
    console.log('Ready to upload to Instagram Reels, TikTok, or YouTube Shorts!');
  } catch (error) {
    console.error('Error:', error.message);
  }
})();
