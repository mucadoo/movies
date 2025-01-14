import { Component, OnInit, Input, OnChanges, SimpleChanges } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { MovieService } from '../movie.service';
import { GenreService } from '../genre.service';
import { VoteService } from '../vote.service';
import { FilmographyService } from '../filmography.service';
import { RatingModalComponent } from '../rating-modal/rating-modal.component';
import { DatePipe, NgForOf, NgIf } from '@angular/common';

@Component({
  selector: 'app-movie-detail',
  standalone: true,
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
    private genreService: GenreService,
    private voteService: VoteService,
    private filmographyService: FilmographyService,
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
        this.loadRelatedData();
      });
    }
  }

  private loadRelatedData(): void {
    if (this.movieId) {
      this.genreService.getGenresByMovie(this.movieId).subscribe(data => {
        this.genres = data;
      });

      this.filmographyService.getFilmographiesByMovie(this.movieId).subscribe(data => {
        this.filmographyTypes = data;
      });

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
    // Implement edit movie logic here
  }

  deleteMovie(movie: any): void {
    // Implement delete movie logic here
  }

  submitRating(event: { email: string, grade: number }): void {
    const newVote = {
      email: event.email,
      grade: event.grade,
      movieId: this.movieId
    };

    this.voteService.addVote(newVote).subscribe(() => {
      this.loadRelatedData();
    });
  }
}
