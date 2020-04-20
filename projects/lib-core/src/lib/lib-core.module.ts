import { NgModule } from '@angular/core';
import { LibCoreComponent } from './lib-core.component';
import { MagnetBoxComponent } from './components/magnet-box/magnet-box.component';



@NgModule({
  declarations: [LibCoreComponent, MagnetBoxComponent],
  imports: [
  ],
  exports: [LibCoreComponent, MagnetBoxComponent]
})
export class LibCoreModule { }
