import { Component, OnInit } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { PersonService } from '../person.service';
import { Person } from '../person.model';
import { PersonModalComponent } from '../person-modal/person-modal.component';
import {FormsModule} from '@angular/forms';
import {NgForOf} from '@angular/common';

@Component({
  selector: 'app-person-list',
  templateUrl: './person-list.component.html',
  imports: [
    FormsModule,
    NgForOf
  ]
})
export class PersonListComponent implements OnInit {
  people: Person[] = [];
  searchTerm: string = '';

  constructor(private personService: PersonService, private modalService: NgbModal) {}

  ngOnInit(): void {
    this.updatePersonList();
  }

  updatePersonList(): void {
    this.personService.getPeople(this.searchTerm).subscribe(people => this.people = people);
  }

  openPersonModal(person?: Person): void {
    const modalRef = this.modalService.open(PersonModalComponent);
    modalRef.componentInstance.person = person ? { ...person } : {};

    modalRef.result.then((result) => {
      if (result) {
        if (result.id) {
          this.personService.updatePerson(result).subscribe(() => this.updatePersonList());
        } else {
          this.personService.createPerson(result).subscribe(() => this.updatePersonList());
        }
      }
    }, (reason) => {
      console.log(`Dismissed: ${reason}`);
    });
  }
}
