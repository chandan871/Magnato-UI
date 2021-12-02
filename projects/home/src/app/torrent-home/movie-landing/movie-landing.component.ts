import { Component, OnDestroy, OnInit } from '@angular/core';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { StateStoreUtilService } from '../../app-support/util/state-store-util.service';
import { HomePageService } from '../home-page/service/home-page.service';

@Component({
  selector: 'home-movie-landing',
  templateUrl: './movie-landing.component.html',
  styleUrls: ['./movie-landing.component.scss']
})
export class MovieLandingComponent implements OnInit, OnDestroy {

  public mediaDetilsResponse: any;

  public isMediaReady: boolean;

  private ngUnSubscribe: Subject<void>

  private torrentTimeout: any;

  private imdbId: string;
  
  constructor(
    private homeService: HomePageService,
    private stateStoreUtilService: StateStoreUtilService
    ) {
    this.ngUnSubscribe = new Subject<void>();
    this.imdbId = this.stateStoreUtilService.getImdbId();
   }
  ngOnDestroy(): void {
    this.ngUnSubscribe.next();
    this.ngUnSubscribe.complete();
    clearInterval(this.torrentTimeout);
  }

  ngOnInit(): void {
    this.isMediaReady = false;
    this.getMediaDetails(this.imdbId);
  }

  /**
   * fetches media detils
   * @returns void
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
        if (localStorage.getItem('imdbId') != mediaId) {
          this.getMegnaticLink(mediaId);
          localStorage.setItem('imdbId', mediaId);
        } else {
          this.getTorrentStatus(mediaId);
        }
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
          this.getTorrentStatus(mediaId);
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
        console.log(torrentInfo.successs);
        if (torrentInfo.successs == true) {
          this.isMediaReady = true;
          clearInterval(this.torrentTimeout);
        }
      }), ((error: any) => {
        console.log(error);
      }), (() => {
        if (this.isMediaReady) {
          clearInterval(this.torrentTimeout);
        }
      })
  }
  
  private getTorrentStatus(mediaId) {
    const interval = 15000;
    if(this.torrentTimeout){
      clearTimeout(this.torrentTimeout);
      this.torrentTimeout = null;
  }
    this.torrentTimeout = setInterval(() => {
      this.getCurrentMediaStatus(mediaId);
    }, interval)
    if (this.isMediaReady) {
      clearInterval(this.torrentTimeout);
    }
  }

}
