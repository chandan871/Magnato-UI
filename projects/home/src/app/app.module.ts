import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { FormsModule } from '@angular/forms';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { MaterialModule } from './../../../material/src/public-api';
import { LibCoreModule, FileService } from './../../../lib-core/src/public-api';
import { TopMenuComponent } from './top-menu/top-menu.component';
import { FooterComponent } from './footer/footer.component';
import { LoginComponent } from './login/login.component';
import { RegistrationComponent } from './registration/registration.component';
import { AdminSideMenuComponent } from './admin-side-menu/admin-side-menu.component';
import { HomePageComponent } from './torrent-home/home-page/home-page.component';
import { HttpClientModule } from '@angular/common/http';
import { SearchBoxComponent } from './top-menu/search-box/search-box.component';
import { HomePageService } from './torrent-home/home-page/service/home-page.service';
import { MovieLandingComponent } from './torrent-home/movie-landing/movie-landing.component';
import { StateStoreUtilService } from './app-support/util/state-store-util.service';
import { StateStoreService } from './app-support/state/state-store.service';



@NgModule({
  declarations: [
    AppComponent,
    TopMenuComponent,
    FooterComponent,
    LoginComponent,
    RegistrationComponent,
    AdminSideMenuComponent,
    HomePageComponent,
    SearchBoxComponent,
    MovieLandingComponent,
  ],
  imports: [
    BrowserModule,
    ReactiveFormsModule,
    FormsModule,
    BrowserAnimationsModule,
    HttpClientModule,
    MaterialModule,
    LibCoreModule,
    AppRoutingModule
  ],
  providers: [FileService, HomePageService, StateStoreUtilService, StateStoreService],
  bootstrap: [AppComponent]
})
export class HomeModule { }
