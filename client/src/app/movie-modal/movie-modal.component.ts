import {Component, Input, OnInit} from '@angular/core';
import {NgbActiveModal, NgbDropdownModule, NgbTypeahead} from '@ng-bootstrap/ng-bootstrap';
import {
  FormBuilder,
  FormGroup,
  Validators,
  FormsModule,
  ReactiveFormsModule,
  AbstractControl,
  ValidatorFn
} from '@angular/forms';
import {Observable, of} from 'rxjs';
import {catchError, debounceTime, distinctUntilChanged, switchMap} from 'rxjs/operators';
import {MovieService} from '../services/movie.service';
import {GenreService} from '../services/genre.service';
import {PersonService} from '../services/person.service';
import {FilmographyTypeService} from '../services/filmography-type.service';
import {Router} from '@angular/router';
import {Movie} from '../model/movie.model';
import {Genre} from '../model/genre.model';
import {Person} from '../model/person.model';
import {Filmography} from '../model/filmography.model';
import {FilmographyType} from '../model/filmography-type.model';
import {NgClass, NgForOf, NgIf} from '@angular/common';

// Custom validator to ensure at least one genre is selected
function atLeastOneGenreValidator(): ValidatorFn {
  return (control: AbstractControl): { [key: string]: any } | null => {
    const genres = control.value;
    return genres && genres.length > 0 ? null : {atLeastOne: true};
  };
}

@Component({
  selector: 'app-movie-modal',
  templateUrl: './movie-modal.component.html',
  imports: [
    FormsModule,
    NgbTypeahead,
    NgForOf,
    ReactiveFormsModule,
    NgIf,
    NgClass,
    NgbDropdownModule
  ],
  styleUrls: ['./movie-modal.component.scss']
})
export class MovieModalComponent implements OnInit {
  @Input() isEditMode: boolean = false;
  @Input() movie: Movie = new Movie();
  genres: Genre[] = [];
  filmographyTypes: FilmographyType[] = [];
  selectedFilmographyType: FilmographyType | null = null;
  searchPeopleQuery: string = '';
  selectedPerson: Person | null = null;
  showValidation: boolean = false;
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
      name: ['', [Validators.required, Validators.maxLength(100)]],
      year: ['', [Validators.required, Validators.min(1888), Validators.max(2100)]],
      releaseDate: ['', Validators.required],
      runningTime: ['', [Validators.required, Validators.min(1), Validators.max(600)]],
      country: ['', [Validators.required, Validators.maxLength(50)]],
      language: ['', [Validators.required, Validators.maxLength(50)]],
      posterLink: ['', [Validators.required, Validators.pattern(/^(ftp|http|https):\/\/[^ "]+$/)]],
      summaryText: ['', [Validators.required, Validators.maxLength(500)]],
      storyline: ['', [Validators.required, Validators.maxLength(1000)]],
      genres: [[], atLeastOneGenreValidator()]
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

  isGenreSelected(genre: Genre): boolean {
    return this.movie.genres.includes(genre);
  }

  toggleGenreSelection(genre: Genre): void {
    if (this.isGenreSelected(genre)) {
      this.movie.genres = this.movie.genres.filter(g => g !== genre);
    } else {
      this.movie.genres.push(genre);
    }
    this.movieForm.get('genres')?.updateValueAndValidity();
  }

  removeGenre(genre: Genre): void {
    if (this.movie.genres) {
      this.movie.genres = this.movie.genres.filter(g => g !== genre);
      this.movieForm.get('genres')?.updateValueAndValidity();
    }
  }

  addFilmography(): void {
    if (this.selectedPerson && this.selectedFilmographyType) {
      if (!this.movie.filmographies) {
        this.movie.filmographies = [];
      }
      if (!this.movie.filmographies.some(f => f.personId === this.selectedPerson?.id && f.filmographyTypeId === this.selectedFilmographyType?.id)) {
        this.movie.filmographies.push({person: this.selectedPerson, filmographyType: this.selectedFilmographyType});
      }
    }
  }

  removeFilmography(filmography: Filmography): void {
    if (this.movie.filmographies) {
      this.movie.filmographies = this.movie.filmographies.filter(f => f.personId !== filmography.personId || f.filmographyTypeId !== filmography.filmographyTypeId);
    }
  }

  saveMovie(): void {
    this.showValidation = true;
    // Mark all controls as touched to trigger validation
    Object.keys(this.movieForm.controls).forEach(field => {
      const control = this.movieForm.get(field);
      control?.markAsTouched({onlySelf: true});
    });

    if (this.movieForm.invalid || this.movie.genres.length === 0) {
      return;
    }

    this.movie = {...this.movie, ...this.movieForm.value};

    if (this.isEditMode) {
      this.movieService.updateMovie(this.movie).subscribe(() => {
        this.movieService.notifyMovieUpdated();
        this.activeModal.close('saved');
        this.router.navigate(['movies', this.movie.id]);
      });
    } else {
      this.movieService.createMovie(this.movie).subscribe(createdMovie => {
        this.movieService.notifyMovieUpdated();
        this.activeModal.close('saved');
        this.router.navigate(['movies', createdMovie.id]);
      });
    }
  }
}
