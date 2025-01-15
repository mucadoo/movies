const { Op } = require('sequelize');
const { Person, Movie, Filmography, FilmographyType } = require('../models');

// Get all people or search people by query
exports.getPeople = async (req, res) => {
    try {
        const { query } = req.query;
        let whereClause = {};

        if (query && query.trim()) {
            whereClause = {
                [Op.or]: [
                    { name: { [Op.iLike]: `%${query}%` } },
                    { resume: { [Op.iLike]: `%${query}%` } }
                ],
            };
        }

        const people = await Person.findAll({
            where: whereClause,
            include: [{ model: Movie, include: [{ model: Filmography, include: [FilmographyType] }] }],
        });
        res.status(200).json(people);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Get a person by ID
exports.getPersonById = async (req, res) => {
    try {
        const { id } = req.params;
        const person = await Person.findByPk(id, {
            include: [{ model: Movie, include: [{ model: Filmography, include: [FilmographyType] }] }],
        });

        if (person) {
            res.status(200).json(person);
        } else {
            res.status(404).json({ error: 'Person not found' });
        }
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Create a new person
exports.createPerson = async (req, res) => {
    try {
        const { name, poster_link, resume, born } = req.body;
        const person = await Person.create({ name, poster_link, resume, born });
        res.status(201).json(person);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Update a person
exports.updatePerson = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, poster_link, resume, born } = req.body;
        const person = await Person.findByPk(id);

        if (!person) {
            return res.status(404).json({ error: 'Person not found' });
        }

        await person.update({ name, poster_link, resume, born });
        res.status(200).json(person);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Delete a person
exports.deletePerson = async (req, res) => {
    try {
        const { id } = req.params;
        const person = await Person.findByPk(id);

        if (!person) {
            return res.status(404).json({ error: 'Person not found' });
        }

        await person.destroy();
        res.status(204).send();
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
