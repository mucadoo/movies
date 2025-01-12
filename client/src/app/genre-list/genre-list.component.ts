import { Component, OnInit } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { GenreService } from '../genre.service';
import { Genre } from '../genre.model';
import { GenreFormComponent } from '../genre-form/genre-form.component';
import {NgForOf} from '@angular/common';

@Component({
  selector: 'app-genre-list',
  templateUrl: './genre-list.component.html',
  imports: [
    NgForOf
  ]
})
export class GenreListComponent implements OnInit {
  genres: Genre[] = [];

  constructor(private genreService: GenreService, private modalService: NgbModal) {}

  ngOnInit(): void {
    this.updateGenreList();
  }

  updateGenreList(): void {
    this.genreService.getGenres().subscribe(genres => this.genres = genres);
  }

  openGenreModal(): void {
    const modalRef = this.modalService.open(GenreFormComponent);
    modalRef.result.then((result) => {
      if (result) {
        this.genreService.createGenre(result).subscribe(() => {
          this.updateGenreList();
        });
      }
    }, (reason) => {
      console.log('Dismissed', reason);
    });
  }
}
