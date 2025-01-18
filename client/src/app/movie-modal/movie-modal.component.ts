import { Component, Input, OnInit, Output, EventEmitter } from '@angular/core';
import { NgbActiveModal, NgbTypeahead } from '@ng-bootstrap/ng-bootstrap';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Observable, of } from 'rxjs';
import { catchError, debounceTime, distinctUntilChanged, switchMap } from 'rxjs/operators';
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
import {NgForOf} from '@angular/common';

@Component({
  selector: 'app-movie-modal',
  templateUrl: './movie-modal.component.html',
  imports: [
    FormsModule,
    NgbTypeahead,
    NgForOf,
    ReactiveFormsModule
  ],
  styleUrls: ['./movie-modal.component.scss']
})
export class MovieModalComponent implements OnInit {
  @Input() isEditMode: boolean = false;
  @Input() movie: Movie = new Movie();
  @Output() movieUpdated = new EventEmitter<void>(); // Add this line
  genres: Genre[] = [];
  filmographyTypes: FilmographyType[] = [];
  selectedGenre: Genre | null = null;
  selectedFilmographyType: FilmographyType | null = null;
  searchPeopleQuery: string = '';
  selectedPerson: Person | null = null;
  movieForm: FormGroup;

  constructor(
    public activeModal: NgbActiveModal,
    private movieService: MovieService,
    private genreService: GenreService,
    private personService: PersonService,
    private filmographyTypeService: FilmographyTypeService,
    private fb: FormBuilder,
    private router: Router
  ) {
    this.movieForm = this.fb.group({
      name: [''],
      year: [''],
      releaseDate: [''],
      runningTime: [''],
      country: [''],
      language: [''],
      summaryText: [''],
      storyline: [''],
      selectedGenre: ['']
    });
  }

  ngOnInit(): void {
    this.loadGenres();
    this.loadFilmographyTypes();
    this.movieForm.patchValue(this.movie);
  }

  search = (text$: Observable<string>): Observable<Person[]> => {
    return text$.pipe(
      debounceTime(300),
      distinctUntilChanged(),
      switchMap(term =>
        this.personService.getPeople(term).pipe(
          catchError(() => of([]))
        )
      )
    );
  };

  formatter = (x: Person): string => x.name;

  onPersonSelected(event: any): void {
    this.selectedPerson = event.item;
  }

  loadGenres(): void {
    this.genreService.getGenres().subscribe(data => {
      this.genres = data;
    });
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
        this.movie.filmographies.push({ person: this.selectedPerson, filmographyType: this.selectedFilmographyType });
      }
    }
  }

  removeFilmography(filmography: Filmography): void {
    if (this.movie.filmographies) {
      this.movie.filmographies = this.movie.filmographies.filter(f => f.personId !== filmography.personId || f.filmographyTypeId !== filmography.filmographyTypeId);
    }
  }

  saveMovie(): void {
    this.movie = { ...this.movie, ...this.movieForm.value };

    if (this.isEditMode) {
      this.movieService.updateMovie(this.movie).subscribe(() => {
        this.movieUpdated.emit();
        this.activeModal.close('saved');
        this.router.navigate(['movies', this.movie.id]);
      });
    } else {
      this.movieService.createMovie(this.movie).subscribe(createdMovie => {
        this.movieUpdated.emit();
        this.activeModal.close('saved');
        this.router.navigate(['movies', createdMovie.id]);
      });
    }
  }
}
