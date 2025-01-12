import { Component, Input } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { Genre } from '../genre.model';

@Component({
  selector: 'app-genre-form',
  templateUrl: './genre-form.component.html',
})
export class GenreFormComponent {
  @Input() genre: Genre = { name: '' };

  constructor(public activeModal: NgbActiveModal) {}
}
