import { Component, Input, Output, EventEmitter } from '@angular/core';
import { NgbActiveModal, NgbModule, NgbRatingConfig } from '@ng-bootstrap/ng-bootstrap';
import {FormsModule} from '@angular/forms';

@Component({
  selector: 'app-rating-modal',
  imports: [
    NgbModule,
    FormsModule,
    // Ensure NgbModule is imported here as well
  ],
  templateUrl: './rating-modal.component.html',
  styleUrls: ['./rating-modal.component.scss']
})
export class RatingModalComponent {
  @Input() movieName: string = '';
  @Output() submitRating = new EventEmitter<{ email: string, grade: number }>();
  email: string = '';
  rating: number = 0;  // Ensure this is a number

  constructor(public activeModal: NgbActiveModal, ratingConfig: NgbRatingConfig) {
    ratingConfig.max = 10;  // Set the max rating to 10
    ratingConfig.readonly = false;
  }

  onSubmit(): void {
    this.submitRating.emit({ email: this.email, grade: this.rating });
    this.activeModal.close();
  }
}
