import {Component, OnInit} from '@angular/core';
import {Router} from '@angular/router';
import {FormsModule} from '@angular/forms';
import {NgForOf} from '@angular/common';
import { PersonService } from '../person.service';
import {MovieService} from '../movie.service';

@Component({
  selector: 'app-person-list',
  templateUrl: './person-list.component.html',
  styleUrls: ['./person-list.component.scss'],
  imports: [
    FormsModule,
    NgForOf
  ]
})
export class PersonListComponent implements OnInit {
  searchPerson: string = '';
  persons: any[] = [];

  constructor(private personService: PersonService,private router: Router) { }

  ngOnInit(): void {
    this.updatePersonList();
  }

  updatePersonList(): void {
    this.personService.getPeople(this.searchPerson).subscribe(data => {
      this.persons = data;
    });
  }

  showPerson(movie: any): void {
    this.router.navigate(['people', movie.id]);
  }

  addPerson(): void {
    // Implement add person logic here
  }
}
