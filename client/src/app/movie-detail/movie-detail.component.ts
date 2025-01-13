import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { MovieService } from '../movie.service';
import {NgbNavItem} from '@ng-bootstrap/ng-bootstrap';
import {DatePipe, NgForOf, NgIf} from '@angular/common';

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
export class MovieDetailComponent implements OnInit {
  selectedMovie: any;

  constructor(private route: ActivatedRoute, private movieService: MovieService) { }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.movieService.getMovies(id).subscribe(data => {
        this.selectedMovie = data[0]; // Assuming the API returns an array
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
