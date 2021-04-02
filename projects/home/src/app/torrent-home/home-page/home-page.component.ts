import { Component, OnInit } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { FileService } from './../../../../../lib-core/src/public-api';
declare const WebTorrent: any ;



@Component({
  selector: 'home-home-page',
  templateUrl: './home-page.component.html',
  styleUrls: ['./home-page.component.scss']
})
export class HomePageComponent implements OnInit {
  fileUrl: any;
  fileInfo: any;
  slides: { image: string; }[]
  constructor(private file: FileService, private sanitizer: DomSanitizer) { }

  ngOnInit(): void {
  this.playMedia();
  
  this.slides = [{'image': 'https://image.shutterstock.com/image-photo/background-tree-nature-animal-green-260nw-1645246957.jpg'}, {'image': 'https://image.shutterstock.com/image-photo/3d-wallpaper-beautiful-flower-background-260nw-1385636237.jpg'},{'image': 'https://image.shutterstock.com/image-photo/3d-wallpaper-swan-pink-tree-260nw-1687707232.jpg'}, {'image': 'https://image.shutterstock.com/image-photo/green-table-plant-between-pink-260nw-761064199.jpg'}, {'image': 'https://image.shutterstock.com/image-photo/green-table-plant-between-pink-260nw-761064199.jpg'}];
  }

  getMagnetLink(link: any){
    console.log(link);
    const payload: any = {magnet: link};
    this.file.saveMagnetLink(payload).subscribe((data)=>{
      console.log(data, 'error');
      this.fileInfo = data;
    })

  }
  downloadFiles(){
    /* let blobData: any;
    this.file.downloadTorrent().subscribe((data)=>{
      console.log(data);

      blobData = data;
    })
    const blob = new Blob([blobData], { type: 'application/octet-stream' });
    console.log(blobData);

    this.fileUrl = this.sanitizer.bypassSecurityTrustResourceUrl(window.URL.createObjectURL(blob));
    console.log(this.fileUrl); */
    window.open(this.file.downloadTorrent());
  }
  playMedia(){
    const torrentId = 'magnet:?xt=urn:btih:5ce0bfba1c5a73ced27e47d5e24baab162b5c97e&dn=Bloodshot.2020.1080p.WEBRip.x264.AAC5.1-MP4&tr=udp%3A%2F%2Ftracker.openbittorrent.com%3A80&tr=udp%3A%2F%2Ftracker.publicbt.com%3A80&tr=udp%3A%2F%2Ftracker.ccc.de%3A80'+'&tr=wss%3A%2F%2Ftracker.btorrent.xyz&tr=wss%3A%2F%2Ftracker.openwebtorrent.com&tr=wss%3A%2F%2Ftracker.fastcast.nz&ws=https%3A%2F%2Fwebtorrent.io%2Ftorrents%2F';
    //const torrentId = 'magnet:?xt=urn:btih:2725fb69744ce5f7329e270942f7c08bc58a3adb&dn=Bad+Boys+%281995%29+720p+-+mkv+-+550mb+-+YIFY&tr=udp%3A%2F%2Ftracker.openbittorrent.com%3A80&tr=udp%3A%2F%2Ftracker.publicbt.com%3A80&tr=udp%3A%2F%2Ftracker.ccc.de%3A80'+'&tr=wss%3A%2F%2Ftracker.btorrent.xyz&tr=wss%3A%2F%2Ftracker.openwebtorrent.com&tr=wss%3A%2F%2Ftracker.fastcast.nz&ws=https%3A%2F%2Fwebtorrent.io%2Ftorrents%2F';
    const client = new WebTorrent()
    console.log(client);
    client.add(torrentId, function (torrent: { magnetURI: any; files: any[]; }) {
      console.log(torrent);
      console.log(torrent.magnetURI);
      // Torrents can contain many files. Let's use the .mp4 file
      const file = torrent.files.find(function (file: { name: string; }) {
        console.log(file);

        return file.name.endsWith('.mp4');
      })
      // Stream the file in the browser
      file.appendTo('#output')
      document.querySelector('video').setAttribute('type', 'video/webm');
      //console.log('track', file.appendTo);
      //console.log('track', file.appendTo('#output'));
    })
  }

}
