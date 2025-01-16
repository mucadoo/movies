import {Request, Response} from 'express';
import {Op} from 'sequelize';
import Movie from '../models/Movie';
import Genre from '../models/Genre';
import Person from '../models/Person';
import Filmography from '../models/Filmography';
import FilmographyType from '../models/FilmographyType';
import {MovieGenre, Vote} from "../models";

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
                    model: Filmography,
                    include: [ FilmographyType, Person ],
                }
            ]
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
            include: [Genre, Vote,
                {
                    model: Filmography,
                    include: [ FilmographyType, Person ],
                }
            ]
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
            const filmographies = people.map((person: { id: number; filmographyTypeId: number }) => ({
                movieId: movie.id,
                personId: person.id,
                filmographyTypeId: person.filmographyTypeId
            }));
            await Filmography.bulkCreate(filmographies);
        }

        res.status(201).json(movie);
    } catch (err) {
        res.status(500).json({ error: (err as Error).message });
    }
};

// Update a movie
export const updateMovie = async (req: Request, res: Response): Promise<void> => {
    try {
        const { id } = req.params;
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
            res.status(404).json({ error: 'Movie not found' });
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
            await movie.$set('genres', []);
            await movie.$set('genres', genres);
        }

        if (people) {
            await Filmography.destroy({ where: { movieId: movie.id } });

            const filmographies = people.map((person: { id: number; filmographyTypeId: number }) => ({
                movieId: movie.id,
                personId: person.id,
                filmographyTypeId: person.filmographyTypeId
            }));
            await Filmography.bulkCreate(filmographies);
        }

        res.status(200).json(movie);
    } catch (err) {
        res.status(500).json({ error: (err as Error).message });
    }
};

// Delete a movie
export const deleteMovie = async (req: Request, res: Response): Promise<void> => {
    try {
        const { id } = req.params;
        const movie = await Movie.findByPk(id);

        if (!movie) {
            res.status(404).json({ error: 'Movie not found' });
            return;
        }

        // Remove associated genres
        await movie.$set('genres', []); // Disassociate all genres

        // Manually delete associated Filmography entries
        await Filmography.destroy({ where: { movieId: id } });

        // Manually delete associated MovieGenre entries
        await MovieGenre.destroy({ where: { movieId: id } });

        // Finally, delete the movie
        await movie.destroy();

        res.status(204).send();
    } catch (err) {
        res.status(500).json({ error: (err as Error).message });
    }
};
