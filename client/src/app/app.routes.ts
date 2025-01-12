import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MovieListComponent } from './movie-list/movie-list.component';
import { MovieDetailComponent } from './movie-detail/movie-detail.component';
import { PersonListComponent } from './person-list/person-list.component';
import { GenreListComponent } from './genre-list/genre-list.component';
import { FilmographyListComponent } from './filmography-list/filmography-list.component';
import { VoteListComponent } from './vote-list/vote-list.component';

const routes: Routes = [
  { path: '', redirectTo: '/movies', pathMatch: 'full' },
  { path: 'movies', component: MovieListComponent },
  { path: 'movies/:id', component: MovieDetailComponent },
  { path: 'people', component: PersonListComponent },
  { path: 'genres', component: GenreListComponent },
  { path: 'filmographies', component: FilmographyListComponent },
  { path: 'votes', component: VoteListComponent },
  // Add more routes as needed
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
