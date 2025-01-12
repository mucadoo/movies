import { Component, OnInit } from '@angular/core';
import { FilmographyService } from '../filmography.service';
import { Filmography } from '../filmography.model';
import {NgForOf} from '@angular/common';

@Component({
  selector: 'app-filmography-list',
  templateUrl: './filmography-list.component.html',
  imports: [
    NgForOf
  ]
})
export class FilmographyListComponent implements OnInit {
  filmographies: Filmography[] = [];

  constructor(private filmographyService: FilmographyService) {}

  ngOnInit(): void {
    this.updateFilmographyList();
  }

  updateFilmographyList(): void {
    this.filmographyService.getFilmographies().subscribe(filmographies => this.filmographies = filmographies);
  }
}
