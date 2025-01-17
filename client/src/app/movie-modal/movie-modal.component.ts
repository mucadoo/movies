import { Component, Input, OnInit } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { MovieService } from '../services/movie.service';
import { GenreService } from '../services/genre.service';
import { PersonService } from '../services/person.service';
import { FilmographyTypeService } from '../services/filmography-type.service';
import { Router } from '@angular/router';
import { Movie } from '../model/movie.model';
import { Genre } from '../model/genre.model';
import { Person } from '../model/person.model';
import { Filmography } from '../model/filmography.model';
import { FilmographyType } from '../model/filmography-type.model';
import {FormsModule} from '@angular/forms';
import {NgForOf} from '@angular/common';

@Component({
  selector: 'app-movie-modal',
  templateUrl: './movie-modal.component.html',
  imports: [
    FormsModule,
    NgForOf
  ],
  styleUrls: ['./movie-modal.component.scss']
})
export class MovieModalComponent implements OnInit {
  @Input() isEditMode: boolean = false;
  @Input() movie: Movie = new Movie();
  genres: Genre[] = [];
  filteredPeople: Person[] = [];
  filmographyTypes: FilmographyType[] = [];
  selectedGenre: Genre | null = null;
  selectedPerson: Person | null = null;
  selectedFilmographyType: FilmographyType | null = null;
  searchPeopleQuery: string = '';

  constructor(
    public activeModal: NgbActiveModal,
    private movieService: MovieService,
    private genreService: GenreService,
    private personService: PersonService,
    private filmographyTypeService: FilmographyTypeService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadGenres();
    this.loadFilmographyTypes();
  }

  loadGenres(): void {
    this.genreService.getGenres().subscribe(data => {
      this.genres = data;
    });
  }

  searchPeople(): void {
    if (this.searchPeopleQuery.length > 2) {  // To avoid too many requests
      this.personService.getPeople(this.searchPeopleQuery).subscribe(data => {
        this.filteredPeople = data;
      });
    } else {
      this.filteredPeople = [];
    }
  }

  loadFilmographyTypes(): void {
    this.filmographyTypeService.getFilmographyTypes().subscribe(data => {
      this.filmographyTypes = data;
    });
  }

  addGenre(genre: Genre | null): void {
    if (!this.movie.genres) {
      this.movie.genres = [];
    }
    if (genre && !this.movie.genres.includes(genre)) {
      this.movie.genres.push(genre);
    }
  }

  removeGenre(genre: Genre): void {
    if (this.movie.genres) {
      this.movie.genres = this.movie.genres.filter(g => g !== genre);
    }
  }

  addFilmography(): void {
    if (this.selectedPerson && this.selectedFilmographyType) {
      if (!this.movie.filmographies) {
        this.movie.filmographies = [];
      }
      if (!this.movie.filmographies.some(f => f.personId === this.selectedPerson?.id && f.filmographyTypeId === this.selectedFilmographyType?.id)) {
        this.movie.filmographies.push({ person: this.selectedPerson, personId: this.selectedPerson.id, filmographyType: this.selectedFilmographyType, filmographyTypeId: this.selectedFilmographyType.id });
      }
    }
  }

  removeFilmography(filmography: Filmography): void {
    if (this.movie.filmographies) {
      this.movie.filmographies = this.movie.filmographies.filter(f => f.personId !== filmography.personId || f.filmographyTypeId !== filmography.filmographyTypeId);
    }
  }

  saveMovie(): void {
    if (this.isEditMode) {
      this.movieService.updateMovie(this.movie).subscribe(() => {
        this.activeModal.close('saved');
        this.router.navigate(['movies', this.movie.id]);
      });
    } else {
      this.movieService.createMovie(this.movie).subscribe(createdMovie => {
        this.activeModal.close('saved');
        this.router.navigate(['movies', createdMovie.id]);
      });
    }
  }
}
