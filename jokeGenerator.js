const axios = require('axios');

class JokeGenerator {
  constructor() {
    this.baseUrl = 'https://v2.jokeapi.dev/joke/';
    this.validCategories = ['Any', 'General', 'Programming', 'Knock-Knock', 'Dark'];
  }

  /**
   * Validate if category is supported
   * @param {string} category - Joke category
   * @returns {boolean} - Is category valid
   */
  isValidCategory(category) {
    return this.validCategories.includes(category);
  }

  /**
   * Fetch a single random joke
   * @param {string} category - Joke category (default: 'Any')
   * @returns {Promise<Object>} - Joke object
   */
  async getJoke(category = 'Any') {
    try {
      if (!this.isValidCategory(category)) {
        throw new Error(`Invalid category. Use: ${this.validCategories.join(', ')}`);
      }

      const response = await axios.get(`${this.baseUrl}${category}`);
      return {
        success: true,
        data: response.data,
        error: null
      };
    } catch (error) {
      return {
        success: false,
        data: null,
        error: error.message
      };
    }
  }

  /**
   * Fetch multiple jokes
   * @param {number} count - Number of jokes to fetch
   * @param {string} category - Joke category
   * @returns {Promise<Array>} - Array of joke objects
   */
  async getMultipleJokes(count = 5, category = 'Any') {
    const jokes = [];
    for (let i = 0; i < count; i++) {
      const result = await this.getJoke(category);
      if (result.success) {
        jokes.push(result.data);
      }
    }
    return jokes;
  }

  /**
   * Format joke for display
   * @param {Object} joke - Joke object from API
   * @returns {string} - Formatted joke text
   */
  formatJoke(joke) {
    if (joke.type === 'single') {
      return joke.joke;
    } else if (joke.type === 'twopart') {
      return `${joke.setup}\n${joke.delivery}`;
    }
    return 'Joke format not recognized';
  }
}

module.exports = JokeGenerator;
