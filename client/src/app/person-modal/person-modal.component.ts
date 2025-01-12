import { Component, Input } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { Person } from '../person.model';
import {FormsModule} from '@angular/forms';

@Component({
  selector: 'app-person-modal',
  templateUrl: './person-modal.component.html',
  imports: [
    FormsModule
  ]
})
export class PersonModalComponent {
  @Input() person: Person = {
    name: '', poster_link: '', resume: '', born: ''
  };

  constructor(public activeModal: NgbActiveModal) {}
}
