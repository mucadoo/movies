import express = require('express');
import { createOrUpdateVote, getVotesByMovie } from '../controllers/voteController';

const router = express.Router();

router.post('/', createOrUpdateVote);
router.get('/movie/:movieId', getVotesByMovie); // New endpoint to get votes by movie

export default router;
