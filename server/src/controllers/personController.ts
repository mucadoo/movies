import { Request, Response } from 'express';
import { Op } from 'sequelize';
import Person from '../models/Person';
import Movie from '../models/Movie';
import Filmography from '../models/Filmography';
import FilmographyType from '../models/FilmographyType';

// Get all people or search people by query
export const getPeople = async (req: Request, res: Response): Promise<void> => {
    try {
        const { query } = req.query as { query?: string };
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
        res.status(500).json({ error: (err as Error).message });
    }
};

// Get a person by ID
export const getPersonById = async (req: Request, res: Response): Promise<void> => {
    try {
        const { id } = req.params;
        const person = await Person.findByPk(id, {
            include: [{ model: Movie, include: [{ model: Filmography, include: [FilmographyType] }] }],
        });

        if (!person) {
            res.status(404).json({ error: 'Person not found' });
            return;
        }

        res.status(200).json(person);
    } catch (err) {
        res.status(500).json({ error: (err as Error).message });
    }
};

// Create a new person
export const createPerson = async (req: Request, res: Response): Promise<void> => {
    try {
        const { name, posterLink, resume, born } = req.body;
        const person = await Person.create({ name, posterLink, resume, born }  as any);
        res.status(201).json(person);
    } catch (err) {
        res.status(500).json({ error: (err as Error).message });
    }
};

// Update a person
export const updatePerson = async (req: Request, res: Response): Promise<void> => {
    try {
        const { id } = req.params;
        const { name, posterLink, resume, born } = req.body;
        const person = await Person.findByPk(id);

        if (!person) {
            res.status(404).json({ error: 'Person not found' });
            return;
        }

        await person.update({ name, posterLink, resume, born });
        res.status(200).json(person);
    } catch (err) {
        res.status(500).json({ error: (err as Error).message });
    }
};

// Delete a person
export const deletePerson = async (req: Request, res: Response): Promise<void> => {
    try {
        const { id } = req.params;
        const person = await Person.findByPk(id);

        if (!person) {
            res.status(404).json({ error: 'Person not found' });
            return;
        }

        await person.destroy();
        res.status(204).send();
    } catch (err) {
        res.status(500).json({ error: (err as Error).message });
    }
};

