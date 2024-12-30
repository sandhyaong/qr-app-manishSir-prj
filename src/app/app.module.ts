import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { RouteReuseStrategy } from '@angular/router';
import { FormsModule,ReactiveFormsModule } from '@angular/forms';

// import { AngularFireModule } from '@angular/fire/compat';
// import { AngularFireStorageModule } from '@angular/fire/compat/storage';

import { IonicModule, IonicRouteStrategy } from '@ionic/angular';
import { HTTP_INTERCEPTORS, HttpClientModule } from '@angular/common/http';
import { TitleCasePipe } from '@angular/common';
import { ScreenOrientation } from '@awesome-cordova-plugins/screen-orientation/ngx';
import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { AppComponent } from './app.component';
import { AppRoutingModule } from './app-routing.module';
import { Authinterceptor } from './shared/interceptor/auth.interceptor';
import { Storage } from '@ionic/storage';
import { CustomNavService } from './pages/services/custom-nav.service';
import { ThemeService } from 'src/app/theme.service';
import { PercentageBarComponent } from './percentage-bar/percentage-bar.component';
import { ActionButtonsModalComponent } from './action-buttons-modal/action-buttons-modal.component';
import { LocalNotifications } from '@capacitor/local-notifications';
import { FooterComponent } from './footer/footer.component';
//import { BarcodeScanner } from '@ionic-native/barcode-scanner/ngx';
 import{ OptionsModalComponent} from './shared/modal/options-modal.component'  
import { ConfirmationModalComponent } from './shared/modal/confirmation-modal/confirmation-modal.component';
import { environment } from 'src/environments/environment';
import { AngularFireModule } from '@angular/fire/compat';
import { AngularFireStorageModule } from '@angular/fire/compat/storage';

@NgModule({
  declarations: 
  [AppComponent,  
    PercentageBarComponent  ,    
    ActionButtonsModalComponent,FooterComponent, OptionsModalComponent,ConfirmationModalComponent],
  imports: [
    IonicModule.forRoot(),  
    AppRoutingModule, 
    HttpClientModule,
    FormsModule,
    ReactiveFormsModule,
    BrowserModule,
    AngularFireModule.initializeApp(environment.firebaseConfig),
    AngularFireStorageModule
  ],
  providers: [
    { provide: RouteReuseStrategy, useClass: IonicRouteStrategy },
    { provide: HTTP_INTERCEPTORS, useClass: Authinterceptor, multi: true },
    TitleCasePipe,
    ScreenOrientation,
  //  BarcodeScanner,
     [CustomNavService], 
     ThemeService,
  ],
  bootstrap: [AppComponent],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class AppModule {

  constructor() {
    LocalNotifications.requestPermissions().then(permission => {
      if (permission.display === 'granted') {
        console.log('Notification permissions granted.');
      } else {
        console.log('Notification permissions not granted.');
      }
    });
  }


 }
