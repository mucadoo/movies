import type {Route} from '@angular/router';
import {MovieListComponent} from './movie-list/movie-list.component';
import {MovieDetailComponent} from './movie-detail/movie-detail.component';
import {PersonListComponent} from './person-list/person-list.component';
import {PersonDetailComponent} from './person-detail/person-detail.component';

export const routes: Route[] = [
  {path: '', redirectTo: '/movies', pathMatch: 'full'},
  {
    path: 'movies',
    component: MovieListComponent,
    children: [{path: ':id', component: MovieDetailComponent}]
  },
  {
    path: 'staffs',
    component: PersonListComponent,
    children: [{path: ':id', component: PersonDetailComponent}]}
];
