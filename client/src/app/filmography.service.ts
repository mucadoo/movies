import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Filmography } from './filmography.model';

@Injectable({
  providedIn: 'root'
})
export class FilmographyService {
  private apiUrl = 'http://localhost:3000/filmographies';

  constructor(private http: HttpClient) {}

  getFilmographies(): Observable<Filmography[]> {
    return this.http.get<Filmography[]>(this.apiUrl);
  }

  createFilmography(filmography: Filmography): Observable<Filmography> {
    return this.http.post<Filmography>(this.apiUrl, filmography);
  }

  updateFilmography(filmography: Filmography): Observable<Filmography> {
    return this.http.put<Filmography>(`${this.apiUrl}/${filmography.id}`, filmography);
  }

  deleteFilmography(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
