import { FilmographyType } from './filmography-type.model';
import {Movie} from './movie.model';

export interface Person {
  id?: number;
  name: string;
  posterLink: string;
  resume: string;
  born: string;
  createdAt?: string;
  updatedAt?: string;
  movies?: Movie[];
  filmographyTypes?: FilmographyType[];
}
