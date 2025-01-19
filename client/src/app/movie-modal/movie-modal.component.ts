import { Component, Input, OnInit } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { FormBuilder, FormGroup, Validators, AbstractControl, ValidatorFn, ReactiveFormsModule, FormsModule } from '@angular/forms';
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
import { NgClass, NgForOf, NgIf } from '@angular/common';
import { NgMultiSelectDropDownModule } from 'ng-multiselect-dropdown';

// Custom validator to ensure at least one genre is selected
function atLeastOneGenreValidator(): ValidatorFn {
  return (control: AbstractControl): { [key: string]: any } | null => {
    const genres = control.value;
    return genres && genres.length > 0 ? null : { atLeastOne: true };
  };
}

@Component({
  selector: 'app-movie-modal',
  templateUrl: './movie-modal.component.html',
  imports: [
    ReactiveFormsModule,
    NgClass,
    NgMultiSelectDropDownModule,
    FormsModule,
    NgIf,
    NgForOf
  ],
  styleUrls: ['./movie-modal.component.scss']
})
export class MovieModalComponent implements OnInit {
  @Input() isEditMode: boolean = false;
  @Input() movie: Movie = new Movie();
  genres: Genre[] = [];
  filmographyTypes: FilmographyType[] = [];
  people: Person[] = [];
  selectedFilmographyType: FilmographyType[] = [];
  selectedPerson: Person[] = [];
  showValidation: boolean = false;
  movieForm: FormGroup;
  dropdownSettings = {};
  peopleDropdownSettings = {};
  filmographyTypeDropdownSettings = {};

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
    this.dropdownSettings = {
      singleSelection: false,
      idField: 'id',
      textField: 'name',
      selectAllText: 'Select All',
      unSelectAllText: 'UnSelect All',
      itemsShowLimit: 3,
      allowSearchFilter: true,
      closeDropDownOnSelection: false,
      enableCheckAll: false,
    };

    this.peopleDropdownSettings = {
      singleSelection: true,
      idField: 'id',
      textField: 'name',
      allowSearchFilter: true,
    };

    this.filmographyTypeDropdownSettings = {
      singleSelection: true,
      idField: 'id',
      textField: 'name',
      allowSearchFilter: true,
    };

    this.personService.getSearchResults().subscribe(people => {
      this.people = people;
    });
  }

  onPeopleFilterChange($event: any) {
    if ($event && $event.text && $event.text.length >= 3) {
      this.personService.search($event.text);
    } else {
      this.people = [];
    }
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

  onGenreSelect(): void {
    this.movieForm.get('genres')?.setValue(this.movie.genres);
    this.movieForm.get('genres')?.markAsTouched();
    this.movieForm.get('genres')?.updateValueAndValidity();
  }

  onGenreTouched(): void {
    this.movieForm.get('genres')?.markAsTouched();
    this.movieForm.get('genres')?.updateValueAndValidity();
  }

  addFilmography(): void {
    if (this.selectedPerson.length > 0 && this.selectedFilmographyType.length > 0) {
      if (!this.movie.filmographies) {
        this.movie.filmographies = [];
      }
      const person = this.selectedPerson[0];
      const filmographyType = this.selectedFilmographyType[0];
      if (!this.movie.filmographies.some(f => f.person?.id === person.id && f.filmographyType?.id === filmographyType.id)) {
        this.movie.filmographies.push({ person, filmographyType });
      }
      this.selectedPerson = [];
      this.selectedFilmographyType = [];
    }
  }

  removeFilmography(filmography: Filmography): void {
    if (this.movie.filmographies) {
      this.movie.filmographies = this.movie.filmographies.filter(f => f.personId !== filmography.personId || f.filmographyTypeId !== filmography.filmographyTypeId);
    }
  }

  saveMovie(): void {
    this.showValidation = true;
    Object.keys(this.movieForm.controls).forEach(field => {
      const control = this.movieForm.get(field);
      control?.markAsTouched({ onlySelf: true });
    });

    if (this.movieForm.invalid || this.movie.genres.length === 0) {
      return;
    }

    this.movie = { ...this.movie, ...this.movieForm.value };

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
