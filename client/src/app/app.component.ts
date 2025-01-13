import { Component, OnInit } from '@angular/core';
import {Router, ActivatedRoute, RouterLink, RouterLinkActive, NavigationEnd} from '@angular/router';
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
    RouterLink,
    RouterLinkActive,
    MovieListComponent,
    PersonListComponent
  ],
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  showMovieDetail: boolean = false;
  showPeopleDetail: boolean = false;

  constructor(private router: Router, private route: ActivatedRoute) {}

  ngOnInit() {
    this.router.events.subscribe((event) => {
      if (event instanceof NavigationEnd) {
        this.updateDetailState();
      }
    });

    this.route.params.subscribe(() => {
      this.updateDetailState();
    });
  }

  private updateDetailState(): void {
    const currentUrl = this.router.routerState.snapshot.url;
    this.showMovieDetail = currentUrl.startsWith('/movies/') && this.hasIdInUrl(currentUrl);
    this.showPeopleDetail = currentUrl.startsWith('/people/') && this.hasIdInUrl(currentUrl);
    console.log(this.showMovieDetail, this.showPeopleDetail);
  }

  private hasIdInUrl(url: string): boolean {
    const parts = url.split('/');
    return parts.length === 3 && !isNaN(Number(parts[2]));
  }
}
