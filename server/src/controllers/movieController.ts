import {Request, Response} from 'express';
import {Op} from 'sequelize';
import Movie from '../models/Movie';
import Genre from '../models/Genre';
import Person from '../models/Person';
import Filmography from '../models/Filmography';
import FilmographyType from '../models/FilmographyType';
import {Vote} from "../models";

// Get all movies or search movies by query
export const getMovies = async (req: Request, res: Response): Promise<void> => {
    try {
        const {query} = req.query as { query?: string };
        let whereClause = {};

        if (query && query.trim()) {
            whereClause = {
                [Op.or]: [
                    {name: {[Op.iLike]: `%${query}%`}},
                    {summaryText: {[Op.iLike]: `%${query}%`}},
                    {storyline: {[Op.iLike]: `%${query}%`}}
                ],
            };
        }

        const movies = await Movie.findAll({
            where: whereClause,
            include: [Genre, Vote,
                {
                    model: Person,
                    include: [ FilmographyType ]
                }
            ],
        });
        res.status(200).json(movies);
    } catch (err) {
        console.error('Error fetching movies:', err);
        res.status(500).json({error: (err as Error).message});
    }
};

// Get a movie by ID
export const getMovieById = async (req: Request, res: Response): Promise<void> => {
    try {
        const {id} = req.params;
        const movie = await Movie.findByPk(id, {
            include: [Genre, {model: Person, include: [{model: Filmography, include: [FilmographyType]}]}],
        });

        if (!movie) {
            res.status(404).json({error: 'Movie not found'});
            return;
        }

        res.status(200).json(movie);
    } catch (err) {
        console.error('Error fetching movie:', err);
        res.status(500).json({error: (err as Error).message});
    }
};

// Create a new movie
export const createMovie = async (req: Request, res: Response): Promise<void> => {
    try {
        const {
            name,
            year,
            runningTime,
            posterLink,
            releaseDate,
            summaryText,
            storyline,
            country,
            language,
            genres,
            people
        } = req.body;
        const movie = await Movie.create({
            name,
            year,
            runningTime,
            posterLink,
            releaseDate,
            summaryText,
            storyline,
            country,
            language
        } as any);

        if (genres) {
            await movie.$set('genres', genres);
        }

        if (people) {
            await movie.$set('people', people);
        }

        res.status(201).json(movie);
    } catch (err) {
        res.status(500).json({error: (err as Error).message});
    }
};

// Update a movie
export const updateMovie = async (req: Request, res: Response): Promise<void> => {
    try {
        const {id} = req.params;
        const {
            name,
            year,
            runningTime,
            posterLink,
            releaseDate,
            summaryText,
            storyline,
            country,
            language,
            genres,
            people
        } = req.body;
        const movie = await Movie.findByPk(id);

        if (!movie) {
            res.status(404).json({error: 'Movie not found'});
            return;
        }

        await movie.update({
            name,
            year,
            runningTime,
            posterLink,
            releaseDate,
            summaryText,
            storyline,
            country,
            language
        });

        if (genres) {
            await movie.$set('genres', genres);
        }

        if (people) {
            await movie.$set('people', people);
        }

        res.status(200).json(movie);
    } catch (err) {
        res.status(500).json({error: (err as Error).message});
    }
};

// Delete a movie
export const deleteMovie = async (req: Request, res: Response): Promise<void> => {
    try {
        const {id} = req.params;
        const movie = await Movie.findByPk(id);

        if (!movie) {
            res.status(404).json({error: 'Movie not found'});
            return;
        }

        await movie.destroy();
        res.status(204).send();
    } catch (err) {
        res.status(500).json({error: (err as Error).message});
    }
};
