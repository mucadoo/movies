const { Filmography, Movie, Person } = require('../models');

// Link a person to a movie
exports.linkPersonToMovie = async (req, res) => {
    try {
        const { movieId, personId, filmographyTypeId } = req.body;
        const filmography = await Filmography.create({ movieId, personId, filmographyTypeId });
        res.status(201).json(filmography);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Unlink a person from a movie
exports.unlinkPersonFromMovie = async (req, res) => {
    try {
        const { movieId, personId } = req.body;
        const filmography = await Filmography.findOne({
            where: { movieId, personId },
        });
        if (filmography) {
            await filmography.destroy();
            res.status(200).json({ message: 'Person unlinked from movie' });
        } else {
            res.status(404).json({ error: 'Link not found' });
        }
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
