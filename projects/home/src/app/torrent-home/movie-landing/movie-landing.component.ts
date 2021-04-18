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

  public isMediaReady: boolean;

  private ngUnSubscribe: Subject<void>

  private loadInitialMovie: string;
  
  constructor(private homeService: HomePageService) {
    this.ngUnSubscribe = new Subject<void>();
    this.loadInitialMovie = 'tt2948372';
   }

  ngOnInit(): void {
    this.isMediaReady = false;
    this.getMediaDetails(this.loadInitialMovie);
  }

  /**
   * fetches media detils
   * returns void
   */
   private getMediaDetails(mediaId?: string, refresh?: boolean): void {
    this.homeService.getMovieDetails(mediaId).pipe(
      takeUntil(this.ngUnSubscribe.asObservable())).subscribe((movieList: any) => {
        console.log(movieList);
        this.mediaDetilsResponse = movieList.searchResult;
        console.log(this.mediaDetilsResponse.title);
        if (refresh) {
          this.isMediaReady = false;
        }
        this.getMegnaticLink(mediaId);
      }), ((error: any) => {
        console.log(error);
      })
  }

  /**
   * get selected movie from movie landing page
   * @param event
   * returns void
   */
  public getSelectedMediaDetails(event: string): void {
    console.log(event);
    this.getMediaDetails(event, true);
  }

  /**
   * getMegnaticLink for selected media by calling api
   * @param imdbId
   * returns void
   */
  private getMegnaticLink(mediaId: string): void {
    this.homeService.searchTorrent(mediaId).pipe(
      takeUntil(this.ngUnSubscribe.asObservable())).subscribe((torrentInfo: any) => {
        console.log(torrentInfo);
        setTimeout(() => {
          this.getCurrentMediaStatus(mediaId);
        }, 8000);
      }), ((error: any) => {
        console.log(error);
      })
  }

  /**
   * getCurrentMediaStatus
   */
  public getCurrentMediaStatus(mediaId): void {
    this.homeService.setTorrent(mediaId).pipe(
      takeUntil(this.ngUnSubscribe.asObservable())).subscribe((torrentInfo: any) => {
        console.log(torrentInfo);
        setTimeout(() => {
          this.isMediaReady = true;
        }, 2000);
      }), ((error: any) => {
        console.log(error);
      })
  }

}
