import { NgModule } from '@angular/core';
import { LibCoreComponent } from './lib-core.component';
import { MagnetBoxComponent } from './components/magnet-box/magnet-box.component';
import { MediaCardComponent } from './widgets/media-card/media-card.component';
import { CommonModule } from "@angular/common";
import { BrowserModule } from '@angular/platform-browser';
import { VideoPlayerComponent } from './widgets/video-player/video-player.component'
import {VgCoreModule} from '@videogular/ngx-videogular/core';
import {VgControlsModule} from '@videogular/ngx-videogular/controls';
import {VgOverlayPlayModule} from '@videogular/ngx-videogular/overlay-play';
import {VgBufferingModule} from '@videogular/ngx-videogular/buffering';




@NgModule({
  declarations: [
    LibCoreComponent, 
    MagnetBoxComponent, 
    MediaCardComponent, 
    VideoPlayerComponent
  ],
  imports: [
    CommonModule, 
    BrowserModule,
    VgCoreModule,
    VgControlsModule,
    VgOverlayPlayModule,
    VgBufferingModule
  ],
  exports: [
    LibCoreComponent, 
    MagnetBoxComponent, 
    MediaCardComponent,
    VideoPlayerComponent
  ]
})
export class LibCoreModule { }
