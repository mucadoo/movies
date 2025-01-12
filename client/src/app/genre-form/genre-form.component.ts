import { Component, Input } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { Genre } from '../genre.model';
import {FormsModule} from '@angular/forms';

@Component({
  selector: 'app-genre-form',
  templateUrl: './genre-form.component.html',
  imports: [
    FormsModule
  ]
})
export class GenreFormComponent {
  @Input() genre: Genre = { name: '' };

  constructor(public activeModal: NgbActiveModal) {}
}
