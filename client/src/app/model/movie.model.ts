import {Genre} from './genre.model';
import {FilmographyType} from './filmography-type.model';
import {Person} from './person.model';
import {Vote} from './vote.model';
import {Filmography} from './filmography.model';

export interface Movie {
  id?: number;
  name: string;
  year: number;
  runningTime: number;
  posterLink: string;
  releaseDate: string;
  summaryText: string;
  storyline: string;
  country: string;
  language: string;
  createdAt?: string;
  updatedAt?: string;
  Filmography?: Filmography;
  genres?: Genre[];
  votes?: Vote[];
  filmographyTypes?: FilmographyType[];
  people?: Person[];
}
