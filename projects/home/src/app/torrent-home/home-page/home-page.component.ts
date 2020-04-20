import { Component, OnInit } from '@angular/core';
import { FileService } from './../../../../../lib-core/src/public-api';

@Component({
  selector: 'home-home-page',
  templateUrl: './home-page.component.html',
  styleUrls: ['./home-page.component.scss']
})
export class HomePageComponent implements OnInit {

  constructor(private file: FileService) { }

  ngOnInit(): void {
  }

  getMagnetLink(link){
    console.log(link);
    this.file.saveMagnetLink(link).subscribe((data)=>{
      console.log(data, "error");

    })

  }

}
