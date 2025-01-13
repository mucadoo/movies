import { Component, OnInit, Input, OnChanges, SimpleChanges } from '@angular/core';
import { MovieService } from '../movie.service';
import { NgbNavItem } from '@ng-bootstrap/ng-bootstrap';
import { DatePipe, NgForOf, NgIf } from '@angular/common';

@Component({
  selector: 'app-movie-detail',
  templateUrl: './movie-detail.component.html',
  imports: [
    NgbNavItem,
    NgForOf,
    DatePipe,
    NgIf
  ],
  styleUrls: ['./movie-detail.component.scss']
})
export class MovieDetailComponent implements OnInit, OnChanges {
  @Input() movieId: string | null = null;
  selectedMovie: any;

  constructor(private movieService: MovieService) { }

  ngOnInit(): void {
    this.loadMovieDetail();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['movieId'] && !changes['movieId'].isFirstChange()) {
      this.loadMovieDetail();
    }
  }

  private loadMovieDetail(): void {
    if (this.movieId) {
      this.movieService.getMovie(this.movieId).subscribe(data => {
        this.selectedMovie = data;
      });
    }
  }

  rateMovie(movie: any): void {
    // Implement rate movie logic here
  }

  editMovie(movie: any): void {
    // Implement edit movie logic here
  }

  deleteMovie(movie: any): void {
    // Implement delete movie logic here
  }

  manageStars(star: number): void {
    // Implement star management logic here
  }
}
