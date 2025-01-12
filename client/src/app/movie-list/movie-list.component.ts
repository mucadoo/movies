import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { MovieService } from '../movie.service';
import { Movie } from '../movie.model';
import { MovieModalComponent } from '../movie-modal/movie-modal.component';

@Component({
  selector: 'app-movie-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './movie-list.component.html',
})
export class MovieListComponent {
  movies: Movie[] = [];
  searchTerm: string = '';

  constructor(private movieService: MovieService, private modalService: NgbModal) {}

  ngOnInit(): void {
    this.updateMovieList();
  }

  updateMovieList(): void {
    this.movieService.getMovies(this.searchTerm).subscribe(movies => this.movies = movies);
  }

  openMovieModal(movie?: Movie): void {
    const modalRef = this.modalService.open(MovieModalComponent);
    modalRef.componentInstance.movie = movie ? { ...movie } : {};

    modalRef.result.then((result) => {
      if (result) {
        if (result.id) {
          this.movieService.updateMovie(result).subscribe(() => this.updateMovieList());
        } else {
          this.movieService.createMovie(result).subscribe(() => this.updateMovieList());
        }
      }
    }, (reason) => {
      console.log(`Dismissed: ${reason}`);
    });
  }
}
