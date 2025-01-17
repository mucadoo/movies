import { Router } from 'express';
import { getFilmographyTypes } from '../controllers/filmographyTypeController';

const router = Router();

router.get('filmography-types/', getFilmographyTypes);

export default router;
