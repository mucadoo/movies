import express = require('express');
import { linkPersonToMovie, unlinkPersonFromMovie } from '../controllers/filmographyController';

const router = express.Router();

router.post('/filmographies/link', linkPersonToMovie);
router.post('/filmographies/unlink', unlinkPersonFromMovie);

export default router;
