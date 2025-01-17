import { Router } from 'express';
import { getFilmographyTypes } from '../controllers/filmographyTypeController';

const router = Router();

router.get('/', getFilmographyTypes);

export default router;
