import { Filmography } from './filmography.model';
import { Movie } from './movie.model';

export interface Person {
  id?: number;
  name: string;
  posterLink: string;
  resume: string;
  born: string;
  createdAt?: string;
  updatedAt?: string;
  Filmography?: Filmography;
  movies?: Movie[];
}
