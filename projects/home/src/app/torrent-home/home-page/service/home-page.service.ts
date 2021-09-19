import { HttpClient, HttpErrorResponse, HttpResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { throwError as observableThrowError, Observable, forkJoin } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import * as HttpUrl from '../../../../../config.json';
import { API_MAP } from '../../../proxies/common-api-endpoints';
 
@Injectable({
  providedIn: 'root'
})
export class HomePageService {

  private api = HttpUrl.apiBaseUrl;

  constructor(private http: HttpClient) { }

  /**
   * method used to fetch list of movies
   */
  public getAllMovies(): Observable<any[]> {
    let trendingMovie = this.http.get(this.api+API_MAP.API_100_getListOfMovies.url).pipe(
      map((response: HttpResponse<Object>) => {
        console.log(response);
        return response;
      }), catchError((error: HttpErrorResponse) => {
        return observableThrowError (error);
      })
    )
    let trendingTv = this.http.get(this.api+API_MAP.API_300_getTrendingTv.url).pipe(
      map((response: HttpResponse<Object>) => {
        console.log(response);
        return response;
      }), catchError((error: HttpErrorResponse) => {
        return observableThrowError (error);
      })
    )
    return forkJoin([trendingMovie, trendingTv]);
  }

  /**
   * method used to fetch list of trending movie
   * @returns Observable<Object>
   */
   public getTrendingMovie(): Observable<Object> {
    return this.http.get(this.api+API_MAP.API_300_getTrendingTv.url).pipe(
      map((response: HttpResponse<Object>) => {
        console.log(response);
        return response;
      }), catchError((error: HttpErrorResponse) => {
        return observableThrowError (error);
      })
    )
  }
  
/**
   * method used to fetch list of movies
   */
 public getMovieDetails(mediaId: string): Observable<Object> {
  return this.http.get(this.api+API_MAP.API_200_getMovieDetails.url, {params: {imdbId: mediaId}}).pipe(
    map((response: HttpResponse<Object>) => {
      console.log(response);
      return response;
    }), catchError((error: HttpErrorResponse) => {
      return observableThrowError (error);
    })
  )
 }

 /**
  * method used to get torrent file
  * @param media id
  * returns torrent
  */
 public searchTorrent(mediaId: string): Observable<Object> {
  return this.http.get(this.api+API_MAP.API_200_getTorrent.url, {params: {searchquery: mediaId}}).pipe(
    map((response: HttpResponse<Object>) => {
      console.log(response);
      return response;
    }), catchError((error: HttpErrorResponse) => {
      return observableThrowError (error);
    })
  )
 }

 /**
  * method used to get torrent file
  * @param media id
  * returns torrent
  */
  public setTorrent(mediaId: string): Observable<Object> {
    return this.http.get(this.api+API_MAP.API_200_setTorrent.url, {params: {mediaId: mediaId}}).pipe(
      map((response: HttpResponse<Object>) => {
        console.log(response);
        return response;
      }), catchError((error: HttpErrorResponse) => {
        return observableThrowError (error);
      })
    )
   }

    /**
  * method used to clear user activity | clear torrent data
  * @param empty
  * returns object
  */
  public clearTorrentData(): Observable<object> {
    return this.http.get(this.api+API_MAP.API_201_clearTorrents.url, {}).pipe(
      map((response: HttpResponse<Object>) => {
        console.log(response);
        return response;
      }), catchError((error: HttpErrorResponse) => {
        return observableThrowError (error);
      })
    )
   }

}
