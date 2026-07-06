const axios = require('axios');

// Function to fetch a random joke
async function getRandomJoke(category = 'Any') {
  try {
    let apiUrl = 'https://v2.jokeapi.dev/joke/';

    // Validate category
    const validCategories = ['Any', 'General', 'Programming', 'Knock-Knock', 'Dark'];
    if (!validCategories.includes(category)) {
      console.error(`Invalid category. Choose from: ${validCategories.join(', ')}`);
      return null;
    }

    apiUrl += category;

    // Fetch the joke
    const response = await axios.get(apiUrl);
    const joke = response.data;

    // Handle single-part jokes
    if (joke.type === 'single') {
      return {
        type: 'single',
        joke: joke.joke,
        category: joke.category
      };
    }

    // Handle two-part jokes (setup and delivery)
    if (joke.type === 'twopart') {
      return {
        type: 'twopart',
        setup: joke.setup,
        delivery: joke.delivery,
        category: joke.category
      };
    }

    return joke;
  } catch (error) {
    console.error('Error fetching joke:', error.message);
    return null;
  }
}

// Function to fetch multiple jokes
async function getMultipleJokes(count = 5, category = 'Any') {
  const jokes = [];
  for (let i = 0; i < count; i++) {
    const joke = await getRandomJoke(category);
    if (joke) {
      jokes.push(joke);
    }
  }
  return jokes;
}

// Function to display a joke
function displayJoke(joke) {
  if (!joke) {
    console.log('No joke available.');
    return;
  }

  if (joke.type === 'single') {
    console.log(`\n😂 ${joke.joke}\n`);
  } else if (joke.type === 'twopart') {
    console.log(`\n🎭 Setup: ${joke.setup}`);
    console.log(`😂 Delivery: ${joke.delivery}\n`);
  }
}

// Main execution
(async () => {
  console.log('🎉 Welcome to the Joke Generator!\n');

  // Get a single random joke
  console.log('--- Single Random Joke ---');
  const singleJoke = await getRandomJoke('General');
  displayJoke(singleJoke);

  // Get multiple jokes from Programming category
  console.log('--- Multiple Programming Jokes ---');
  const multipleJokes = await getMultipleJokes(3, 'Programming');
  multipleJokes.forEach((joke, index) => {
    console.log(`Joke ${index + 1}:`);
    displayJoke(joke);
  });
})();
