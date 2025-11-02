const path = require('path');
// require model using an explicit path to avoid relative-path/casing resolution issues
const jokeModel = require(path.join(__dirname, '..', 'models', 'jokeModel.js'));

exports.getCategories = async (req, res) => {
  const categories = await jokeModel.getCategories();
  res.json(categories);
};

exports.getJokesByCategory = async (req, res) => {
  const { category } = req.params;
  const limit = req.query.limit ? parseInt(req.query.limit) : undefined;
  const jokes = await jokeModel.getJokesByCategory(category, limit);
  if (!jokes.length) {
    return res.status(404).json({ error: 'Category not found' });
  }
  res.json(jokes);
};

exports.getRandomJoke = async (req, res) => {
  const joke = await jokeModel.getRandomJoke();
  res.json(joke);
};

exports.addJoke = async (req, res) => {
  const { category, setup, delivery } = req.body;
  if (!category || !setup || !delivery) {
    return res.status(400).json({ error: 'Missing category, setup, or delivery' });
  }
  await jokeModel.addJoke(category, setup, delivery);
  const jokes = await jokeModel.getJokesByCategory(category);
  res.json(jokes);
};

exports.getAllJokes = async (req, res) => {
  const jokes = await jokeModel.getAllJokes();
  res.json(jokes);
};
