import {Component} from '@angular/core';
import {Router} from '@angular/router';
import {FormsModule} from '@angular/forms';
import {NgForOf} from '@angular/common';

@Component({
  selector: 'app-person-list',
  templateUrl: './person-list.component.html',
  imports: [
    FormsModule,
    NgForOf
  ],
  styleUrls: ['./person-list.component.scss']
})
export class PersonListComponent {
  searchPerson: string = '';
  persons: any[] = [];

  constructor(private router: Router) {
  }

  updatePersonList(): void {
    // Implement person list update logic here
  }

  showPerson(person: any): void {
    this.router.navigate(['/persons', person.id]);
  }

  addPerson(): void {
    // Implement add person logic here
  }
}
