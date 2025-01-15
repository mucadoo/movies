import express = require('express');
import { createOrUpdateVote, getVotesByMovie } from '../controllers/voteController';

const router = express.Router();

router.post('/votes', createOrUpdateVote);
router.get('/votes/movie/:movieId', getVotesByMovie); // New endpoint to get votes by movie

export default router;
