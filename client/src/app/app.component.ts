import { Component, OnInit } from '@angular/core';
import {Router, ActivatedRoute, NavigationEnd, RouterLinkActive, RouterLink} from '@angular/router';
import { filter } from 'rxjs/operators';
import { NgIf } from '@angular/common';
import { MovieDetailComponent } from './movie-detail/movie-detail.component';
import { PersonDetailComponent } from './person-detail/person-detail.component';
import { MovieListComponent } from './movie-list/movie-list.component';
import { PersonListComponent } from './person-list/person-list.component';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  imports: [
    NgIf,
    MovieDetailComponent,
    PersonDetailComponent,
    MovieListComponent,
    PersonListComponent,
    RouterLinkActive,
    RouterLink
  ],
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  showMovieDetail: boolean = false;
  showPeopleDetail: boolean = false;
  movieId: string | null = null;
  personId: string | null = null;

  constructor(private router: Router, private route: ActivatedRoute) {}

  ngOnInit() {
    this.router.events.pipe(filter(event => event instanceof NavigationEnd)).subscribe(() => {
      this.updateDetailState();
    });

    this.route.params.subscribe(() => {
      this.updateDetailState();
    });
  }

  private updateDetailState(): void {
    const currentUrl = this.router.routerState.snapshot.url;
    this.showMovieDetail = currentUrl.startsWith('/movies/') && this.hasIdInUrl(currentUrl);
    this.showPeopleDetail = currentUrl.startsWith('/people/') && this.hasIdInUrl(currentUrl);

    if (this.showMovieDetail) {
      this.movieId = this.extractIdFromUrl(currentUrl);
    } else {
      this.movieId = null;
    }

    if (this.showPeopleDetail) {
      this.personId = this.extractIdFromUrl(currentUrl);
    } else {
      this.personId = null;
    }

    console.log('Show Movie Detail:', this.showMovieDetail);
    console.log('Show People Detail:', this.showPeopleDetail);
    console.log('Movie ID:', this.movieId);
    console.log('Person ID:', this.personId);
  }

  private hasIdInUrl(url: string): boolean {
    const parts = url.split('/');
    return parts.length === 3 && !isNaN(Number(parts[2]));
  }

  private extractIdFromUrl(url: string): string | null {
    const parts = url.split('/');
    return parts.length === 3 ? parts[2] : null;
  }
}
