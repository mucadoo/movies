import { Request, Response } from 'express';
import Filmography from '../models/Filmography';

// Link a person to a movie
export const linkPersonToMovie = async (req: Request, res: Response): Promise<void> => {
    try {
        const { movieId, personId, filmographyTypeId } = req.body;
        const filmography = await Filmography.create({
            movieId, personId, filmographyTypeId
        } as any);
        res.status(201).json(filmography);
    } catch (err) {
        res.status(500).json({ error: (err as Error).message });
    }
};

// Unlink a person from a movie
export const unlinkPersonFromMovie = async (req: Request, res: Response): Promise<void> => {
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
        res.status(500).json({ error: (err as Error).message });
    }
};
