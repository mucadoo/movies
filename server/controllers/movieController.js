const { Movie, Genre, Person, FilmographyType} = require('../models');

// Get all movies
exports.getAllMovies = async (req, res) => {
    try {
        const movies = await Movie.findAll({
            include: [Genre, { model: Person, include: [ FilmographyType ] }],
        });
        res.status(200).json(movies);
    } catch (err) {
        console.error('Error fetching movies:', err);
        res.status(500).json({ error: err.message });
    }
};

// Search movies by name or description
exports.searchMovies = async (req, res) => {
    try {
        const { query } = req.query;
        const movies = await Movie.findAll({
            where: {
                [Op.or]: [
                    { name: { [Op.iLike]: `%${query}%` } },
                    { summary_text: { [Op.iLike]: `%${query}%` } },
                    { storyline: { [Op.iLike]: `%${query}%` } },
                ],
            },
            include: [Genre, Person],
        });
        res.status(200).json(movies);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Create a new movie
exports.createMovie = async (req, res) => {
    try {
        const { name, year, running_time, poster_link, release_date, summary_text, storyline, country, language, genres, people } = req.body;
        const movie = await Movie.create({ name, year, running_time, poster_link, release_date, summary_text, storyline, country, language });

        if (genres) {
            await movie.setGenres(genres);
        }

        if (people) {
            await movie.setPeople(people);
        }

        res.status(201).json(movie);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Update a movie
exports.updateMovie = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, year, running_time, poster_link, release_date, summary_text, storyline, country, language, genres, people } = req.body;
        const movie = await Movie.findByPk(id);

        if (!movie) {
            return res.status(404).json({ error: 'Movie not found' });
        }

        await movie.update({ name, year, running_time, poster_link, release_date, summary_text, storyline, country, language });

        if (genres) {
            await movie.setGenres(genres);
        }

        if (people) {
            await movie.setPeople(people);
        }

        res.status(200).json(movie);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Delete a movie
exports.deleteMovie = async (req, res) => {
    try {
        const { id } = req.params;
        const movie = await Movie.findByPk(id);

        if (!movie) {
            return res.status(404).json({ error: 'Movie not found' });
        }

        await movie.destroy();
        res.status(204).send();
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
