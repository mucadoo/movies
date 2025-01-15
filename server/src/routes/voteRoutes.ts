import express = require('express');
import { createOrUpdateVote } from '../controllers/voteController';

const router = express.Router();

router.post('/votes', createOrUpdateVote);

export default router;
