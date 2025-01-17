import express = require('express');
import { getMovies, getMovieById, createMovie, updateMovie, deleteMovie } from '../controllers/movieController';

const router = express.Router();

router.get('/', getMovies);
router.get('/:id', getMovieById);
router.post('/', createMovie);
router.put('/:id', updateMovie);
router.delete('/:id', deleteMovie);

export default router;
