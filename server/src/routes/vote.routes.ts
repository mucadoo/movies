import express from 'express';
import {createOrUpdateVote, getVotesByMovie} from '../controllers/vote.controller';
import {validateRequest} from '../middleware/validation';
import {voteSchema} from '../validations/vote.validation';

const router = express.Router();

router.post('/', validateRequest(voteSchema), createOrUpdateVote);
router.get('/:movieId', getVotesByMovie);

export default router;
