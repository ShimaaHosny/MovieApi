import { inject, Inject,Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Movies {
  constructor( private http:HttpClient){}
  //private http=inject(HttpClient);

 options = {
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI4N2FiNDY0OWIwMGM3ZDNhNzA4MjA2NzBkY2Q4ZmY2OCIsIm5iZiI6MTc1NjA5NzE0NS40OTcsInN1YiI6IjY4YWJlYTc5Njg3NWM3OTQ1MThkMjFhNiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.HmPleU5DOPJbUtGqjqCXE7arVkCdreXvZZLHv-UmF_4'
  }
};

  getAllMovies():Observable<any>{
   return this.http.get('https://api.themoviedb.org/3/trending/movie/day?language=en-US',this.options)
  }
}
