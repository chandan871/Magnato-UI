import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'lib-core-media-card',
  templateUrl: './media-card.component.html',
  styleUrls: ['./media-card.component.css']
})
export class MediaCardComponent implements OnInit {

@Input() public relatedMedia: any;

@Output() sendMediaInfo = new EventEmitter<any>();

  constructor(private router: Router) { }

  ngOnInit(): void {
    console.log(this.relatedMedia);
  }

  /**
   * navigates to movie lnding page
   * returns void
   */
   public getMediaDetails(mediaId: string): void {
     console.log(mediaId);
     this.sendMediaInfo.emit(mediaId);
  }


}
