import { Component, OnInit, Input, OnChanges, SimpleChanges } from '@angular/core';
import {PersonService} from '../services/person.service';

@Component({
  selector: 'app-person-detail',
  templateUrl: './person-detail.component.html',
  styleUrls: ['./person-detail.component.scss']
})
export class PersonDetailComponent implements OnInit, OnChanges {
  @Input() personId: string | null = null;
  selectedPerson: any;

  constructor(private personService: PersonService) { }

  ngOnInit(): void {
    this.loadPersonDetail();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['personId'] && !changes['personId'].isFirstChange()) {
      this.loadPersonDetail();
    }
  }

  private loadPersonDetail(): void {
    if (this.personId) {
      this.personService.getPerson(this.personId).subscribe(data => {
        this.selectedPerson = data;
      });
    }
  }

  // Implement additional person detail related logic here
}
