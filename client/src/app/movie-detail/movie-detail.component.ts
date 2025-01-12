import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { MovieService } from '../movie.service';
import { Movie } from '../movie.model';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { MovieModalComponent } from '../movie-modal/movie-modal.component';
import {DatePipe, NgIf} from '@angular/common';

@Component({
  selector: 'app-movie-detail',
  imports: [
    DatePipe,
    NgIf
  ],
  templateUrl: './movie-detail.component.html'
})
export class MovieDetailComponent implements OnInit {
  movie: Movie | undefined;

  constructor(
    private route: ActivatedRoute,
    private movieService: MovieService,
    private modalService: NgbModal
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.movieService.getMovie(id).subscribe(movie => this.movie = movie);
  }

  openMovieModal(movie: Movie | undefined): void {
    if (movie) {
      const modalRef = this.modalService.open(MovieModalComponent);
      modalRef.componentInstance.movie = movie;
      modalRef.result.then((result) => {
        if (result) {
          this.movieService.updateMovie(result).subscribe(updatedMovie => {
            this.movie = updatedMovie;
          });
        }
      }, (reason) => {
        console.log('Dismissed', reason);
      });
    }
  }

  deleteMovie(id: number | undefined): void {
    if (id !== undefined) {
      this.movieService.deleteMovie(id).subscribe(() => {
        console.log('Movie deleted');
      });
    }
  }
}
