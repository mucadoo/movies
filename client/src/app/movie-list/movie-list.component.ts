import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { MovieService } from '../movie.service';
import { FormsModule } from '@angular/forms';
import { NgForOf } from '@angular/common';

@Component({
  selector: 'app-movie-list',
  templateUrl: './movie-list.component.html',
  styleUrls: ['./movie-list.component.scss'],
  imports: [
    FormsModule,
    NgForOf
  ]
})
export class MovieListComponent implements OnInit {
  searchMovie: string = '';
  movies: any[] = [];

  constructor(private movieService: MovieService, private router: Router) { }

  ngOnInit(): void {
    this.updateMovieList();
  }

  updateMovieList(): void {
    this.movieService.getMovies(this.searchMovie).subscribe(data => {
      this.movies = data;
    });
  }

  showMovie(movie: any): void {
    this.router.navigate(['/movies', movie.id]);
  }

  addMovie(): void {
    // Implement add movie logic here
  }
}
