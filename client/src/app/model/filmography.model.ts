import {Person} from './person.model';
import {FilmographyType} from './filmography-type.model';

export interface Filmography {
  movieId?: number;
  personId?: number;
  filmographyTypeId?: number;
  createdAt?: string;
  updatedAt?: string;
  person?: Person;
  filmographyType?: FilmographyType;
}
