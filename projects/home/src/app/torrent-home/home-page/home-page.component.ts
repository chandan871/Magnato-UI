import { Component, OnInit } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { FileService } from './../../../../../lib-core/src/public-api';

@Component({
  selector: 'home-home-page',
  templateUrl: './home-page.component.html',
  styleUrls: ['./home-page.component.scss']
})
export class HomePageComponent implements OnInit {
  fileUrl;
  constructor(private file: FileService, private sanitizer: DomSanitizer) { }

  ngOnInit(): void {
  }

  getMagnetLink(link){
    console.log(link);
    this.file.saveMagnetLink(link).subscribe((data)=>{
      console.log(data, "error");

    })

  }
  downloadFiles(){
    let blobData: any;
    this.file.downloadTorrent().subscribe((data)=>{
      blobData = data;
    })
    const blob = new Blob([blobData], { type: 'application/octet-stream' });
    console.log(blobData);

    this.fileUrl = this.sanitizer.bypassSecurityTrustResourceUrl(window.URL.createObjectURL(blob));
  }

}
