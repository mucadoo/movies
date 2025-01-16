import {Component, OnInit, Input, OnChanges, SimpleChanges} from '@angular/core';
import {NgbModal} from '@ng-bootstrap/ng-bootstrap';
import {RatingModalComponent} from '../rating-modal/rating-modal.component';
import {DatePipe, NgForOf, NgIf} from '@angular/common';
import {MovieService} from '../services/movie.service';
import {VoteService} from '../services/vote.service';

@Component({
  selector: 'app-movie-detail',
  imports: [
    NgForOf,
    DatePipe,
    NgIf
  ],
  templateUrl: './movie-detail.component.html',
  styleUrls: ['./movie-detail.component.scss']
})
export class MovieDetailComponent implements OnInit, OnChanges {
  @Input() movieId: string | null = null;
  selectedMovie: any;
  genres: any[] = [];
  filmographyTypes: any[] = [];
  votes: any[] = [];
  averageGrade: number | null = null;

  constructor(
    private movieService: MovieService,
    private voteService: VoteService,
    private modalService: NgbModal
  ) {
  }

  ngOnInit(): void {
    this.loadMovieDetail();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['movieId'] && !changes['movieId'].isFirstChange()) {
      this.loadMovieDetail();
    }
  }

  private loadMovieDetail(): void {
    if (this.movieId) {
      this.movieService.getMovie(this.movieId).subscribe(data => {
        this.selectedMovie = data;
        this.loadRelatedData();
      });
    }
  }

  private loadRelatedData(): void {
    if (this.movieId) {

      this.voteService.getVotesByMovie(this.movieId).subscribe(data => {
        this.votes = data;
        this.calculateAverageGrade();
      });
    }
  }

  private calculateAverageGrade(): void {
    if (this.votes.length > 0) {
      const totalGrade = this.votes.reduce((sum, vote) => sum + vote.grade, 0);
      this.averageGrade = totalGrade / this.votes.length;
    } else {
      this.averageGrade = null;
    }
  }

  openRatingModal(): void {
    const modalRef = this.modalService.open(RatingModalComponent);
    modalRef.componentInstance.movieName = this.selectedMovie.name;
    modalRef.componentInstance.submitRating.subscribe((event: { email: string, grade: number }) => {
      this.submitRating(event);
    });
  }

  editMovie(movie: any): void {
    // Open edit component
  }

  deleteMovie(movie: any): void {
    // Implement delete movie logic here
  }

  submitRating(event: { email: string, grade: number }): void {
    // Open rate movie modal component
  }
}
