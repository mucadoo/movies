import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class FilmographyService {
  private baseUrl = 'http://localhost:3000/filmographies';

  constructor(private http: HttpClient) {}

  getFilmographiesByMovie(movieId: string): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}?movieId=${movieId}`);
  }
}
