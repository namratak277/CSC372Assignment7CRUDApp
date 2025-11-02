const express = require('express');
const router = express.Router();
const jokeController = require('../controllers/jokeController');

router.get('/categories', jokeController.getCategories);
router.get('/category/:category', jokeController.getJokesByCategory);
router.get('/random', jokeController.getRandomJoke);
router.get('/jokes', jokeController.getAllJokes);
router.post('/joke/add', jokeController.addJoke);

module.exports = router;
