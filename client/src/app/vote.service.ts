import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class VoteService {
  private baseUrl = 'http://localhost:3000/votes';

  constructor(private http: HttpClient) {}

  getVotesByMovie(movieId: string): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}?movieId=${movieId}`);
  }

  addVote(vote: any): Observable<any> {
    return this.http.post<any>(this.baseUrl, vote);
  }
}
