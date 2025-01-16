import { Component, OnInit, Input, OnChanges, SimpleChanges } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { RatingModalComponent } from '../rating-modal/rating-modal.component';
import { MovieService } from '../services/movie.service';
import { VoteService } from '../services/vote.service';
import {Movie} from '../model/movie.model';
import {Person} from '../model/person.model';
import {DatePipe, NgForOf, NgIf} from '@angular/common';

@Component({
  selector: 'app-movie-detail',
  templateUrl: './movie-detail.component.html',
  styleUrls: ['./movie-detail.component.scss'],
  imports: [
    NgForOf,
    NgIf,
    DatePipe
  ]
})
export class MovieDetailComponent implements OnInit, OnChanges {
  @Input() movieId: string | null = null;
  selectedMovie: Movie | undefined;
  averageGrade: number | null = null;
  activeTab: number = 0;

  constructor(
    private movieService: MovieService,
    private voteService: VoteService,
    private modalService: NgbModal
  ) {}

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
        this.loadVotes();
      });
    }
  }

  private loadVotes(): void {
    if (this.movieId) {
      this.voteService.getVotesByMovie(this.movieId).subscribe(data => {
        if (this.selectedMovie) {
          this.selectedMovie.votes = data;
          this.calculateAverageGrade();
        }
      });
    }
  }

  private calculateAverageGrade(): void {
    if (this.selectedMovie && this.selectedMovie.votes && this.selectedMovie.votes.length > 0) {
      const totalGrade = this.selectedMovie.votes.reduce((sum, vote) => sum + vote.grade, 0);
      this.averageGrade = totalGrade / this.selectedMovie.votes.length;
    } else {
      this.averageGrade = null;
    }
  }

  getPeopleByFilmographyType(typeId: number): Person[] {
    if (!this.selectedMovie || !this.selectedMovie.people) {
      return [];
    }
    return this.selectedMovie.people.filter(
      person => person.Filmography && person.Filmography.filmographyTypeId === typeId
    );
  }

  openRatingModal(): void {
    const modalRef = this.modalService.open(RatingModalComponent);
    if (this.selectedMovie) {
      modalRef.componentInstance.movieName = this.selectedMovie.name;
      modalRef.componentInstance.submitRating.subscribe((event: { email: string, grade: number }) => {
        this.submitRating(event);
      });
    }
  }

  editMovie(movie: Movie): void {
    // Open edit component
  }

  deleteMovie(movie: Movie): void {
    // Implement delete movie logic here
  }

  submitRating(event: { email: string, grade: number }): void {
    // Handle rating submission
  }
}
