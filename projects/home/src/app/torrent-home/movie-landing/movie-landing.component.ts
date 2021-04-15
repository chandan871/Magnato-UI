import { Component, OnInit } from '@angular/core';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { HomePageService } from '../home-page/service/home-page.service';

@Component({
  selector: 'home-movie-landing',
  templateUrl: './movie-landing.component.html',
  styleUrls: ['./movie-landing.component.scss']
})
export class MovieLandingComponent implements OnInit {

  public mediaDetilsResponse: any;

  private ngUnSubscribe: Subject<void>

  private loadInitialMovie: string;
  
  constructor(private homeService: HomePageService) {
    this.ngUnSubscribe = new Subject<void>();
    this.loadInitialMovie = 'tt2948372';
   }

  ngOnInit(): void {
    this.getMediaDetails(this.loadInitialMovie);
  }

  /**
   * fetches media detils
   * returns void
   */
   private getMediaDetails(mediaId?: string): void {
    this.homeService.getMovieDetails(mediaId).pipe(
      takeUntil(this.ngUnSubscribe.asObservable())).subscribe((movieList: any) => {
        console.log(movieList);
        this.mediaDetilsResponse = movieList.searchResult;
        console.log(this.mediaDetilsResponse.title);
      }), ((error: any) => {
        console.log(error);
      })
  }

  /**
   * get selected movie from movie landing page
   */
  public getSelectedMediaDetails(event: string) {
    console.log(event);
    this.getMediaDetails(event);
  }

}
