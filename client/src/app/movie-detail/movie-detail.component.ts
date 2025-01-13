import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, NavigationEnd } from '@angular/router';
import { MovieService } from '../movie.service';
import { NgbNavItem } from '@ng-bootstrap/ng-bootstrap';
import { DatePipe, NgForOf, NgIf } from '@angular/common';
import { filter } from 'rxjs/operators';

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

  constructor(private route: ActivatedRoute, private router: Router, private movieService: MovieService) { }

  ngOnInit(): void {
    // Subscribe to paramMap changes
    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      if (id) {
        this.loadMovieDetail(id);
      }
    });

    // Also handle URL changes via router events
    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe(() => {
        const id = this.route.snapshot.paramMap.get('id');
        if (id) {
          this.loadMovieDetail(id);
        }
      });
  }

  private loadMovieDetail(id: string): void {
    this.movieService.getMovie(id).subscribe(data => {
      this.selectedMovie = data;
    });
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
