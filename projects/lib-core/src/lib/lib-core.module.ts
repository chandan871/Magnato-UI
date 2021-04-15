import { NgModule } from '@angular/core';
import { LibCoreComponent } from './lib-core.component';
import { MagnetBoxComponent } from './components/magnet-box/magnet-box.component';
import { MediaCardComponent } from './widgets/media-card/media-card.component';
import { CommonModule } from "@angular/common";
import { BrowserModule } from '@angular/platform-browser'




@NgModule({
  declarations: [LibCoreComponent, MagnetBoxComponent, MediaCardComponent],
  imports: [
    CommonModule, BrowserModule
  ],
  exports: [LibCoreComponent, MagnetBoxComponent, MediaCardComponent]
})
export class LibCoreModule { }
