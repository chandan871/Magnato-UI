import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import * as HttpUrl from './../config/config.json';


@Injectable({
  providedIn: 'root'
})
export class FileService {
  url = HttpUrl.apiBaseUrl;
  constructor(private http: HttpClient) {console.log("serive called"); }

  saveMagnetLink(link: string): Observable<object>{
   return this.http.post(this.url+'/addtorrent', link);
  }

  downloadTorrent(): any{
   // return this.http.get(this.url+'/downloadblob');
   return this.url+'/downloadblob';
  }
}
