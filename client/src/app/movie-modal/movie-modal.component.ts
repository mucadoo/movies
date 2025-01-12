import { Component, Input } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { Movie } from '../movie.model';
import {FormsModule} from '@angular/forms';

@Component({
  selector: 'app-movie-modal',
  templateUrl: './movie-modal.component.html',
  imports: [
    FormsModule
  ]
})
export class MovieModalComponent {
  @Input() movie: Movie = {
    grade: '', name: '', year: 0, running_time: 0, poster_link: '', release_date: '',
    summary_text: '', storyline: '', country: '', language: ''
  };

  constructor(public activeModal: NgbActiveModal) {}
}
