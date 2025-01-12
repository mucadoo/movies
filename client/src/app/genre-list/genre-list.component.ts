import { Component, OnInit } from '@angular/core';
import { GenreService } from '../genre.service';
import { Genre } from '../genre.model';

@Component({
  selector: 'app-genre-list',
  templateUrl: './genre-list.component.html',
})
export class GenreListComponent implements OnInit {
  genres: Genre[] = [];

  constructor(private genreService: GenreService) {}

  ngOnInit(): void {
    this.updateGenreList();
  }

  updateGenreList(): void {
    this.genreService.getGenres().subscribe(genres => this.genres = genres);
  }
}
