import { MoviesInterface } from './../../interfaces/movies-interface';
import { Movies } from './../../services/movies';
import { Component, OnInit, WritableSignal, signal } from '@angular/core';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home implements OnInit {
  datalist:WritableSignal<MoviesInterface[]>=signal([]);
  imgSrc: string = 'https://image.tmdb.org/t/p/w500';
  constructor(private movieService: Movies) {}
  getMovies() {
    this.movieService.getAllMovies().subscribe({
      next: (res) => {
        this.datalist.set(res.results) ;
        console.log("Hi" ,res);
      },
    });
  }

  ngOnInit(): void {
    this.getMovies();
  }
}
