const express = require('express');
const router = express.Router();
const voteController = require('../controllers/voteController');

router.post('/votes', voteController.createOrUpdateVote);

module.exports = router;
