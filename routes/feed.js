const express = require('express');

const router = express.Router();

// Controllers

const feedController = require('../controllers/feed');

// End Controllers

// GET /feed/posts
router.get('/post', feedController.getPosts);
// POST /feed/post
router.post('/post', feedController.createPost)

module.exports = router;