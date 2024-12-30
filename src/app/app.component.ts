import { Component, NgZone, OnInit } from '@angular/core';
// import { ScreenOrientation } from '@awesome-cordova-plugins/screen-orientation/ngx';
import { AlertController, ModalController, NavController, Platform } from '@ionic/angular';
import { Location } from '@angular/common';
import { App, URLOpenListenerEvent } from '@capacitor/app';
import { Device } from '@capacitor/device';
import { ThemeService } from 'src/app/theme.service';
import { Plugins } from '@capacitor/core';
import { ApiService } from './shared/services/api.service';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import { ActionButtonsModalComponent } from './action-buttons-modal/action-buttons-modal.component';
import { filter, map, mergeMap } from 'rxjs';
import { PageService } from './shared/services/page_set/page.service';
const { Firebase } = Plugins;
import { BarcodeScanner } from '@capacitor-mlkit/barcode-scanning';
import { CommonService } from './shared/services/common.service';
@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
})
export class AppComponent {
  showFooter: boolean=true;
  constructor(
   // private readonly screenOrient: ScreenOrientation, 
    private platform: Platform, 
    private themeService: ThemeService,
    private navCtrl:NavController,
    private location: Location,
    private alert: AlertController,
    private api: ApiService,
    private zone: NgZone,
    private router: Router,
    private modalController:ModalController,
    private activatedRoute:ActivatedRoute,
    private pageService: PageService,
    private common:CommonService

    ) {
    this.init();
  }
  currentPath='';
  ngOnInit() {
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd),
      map(() => this.activatedRoute),
      map(route => {
        while (route.firstChild) {
          route = route.firstChild;
        }
        return route;
      }),
      mergeMap(route => route.data)
    ).subscribe((data:any) => {
      this.showFooter = data.showFooter !== false; 
      const pageName = this.router.url.split('/').pop();
      console.log('current spage',pageName) // Get the current page name
      this.pageService.setCurrentPage(pageName || 'defaultPage');
      
    });

    this.themeService.theme$.subscribe(theme => {
      document.body.classList.toggle('dark-theme', theme === 'dark');
    });


    console.log('Current Path:', this.currentPath);
    this.activatedRoute.url.subscribe(url => {
     console.log('urell',url);
   });


 

  }
  async initNotification() {

  }
  init() {
    this.platform.ready().then(() => {
      if (this.platform.is('capacitor')) {
       // this.screenOrient.lock(this.screenOrient.ORIENTATIONS.PORTRAIT);
      }
      this.platform.backButton.subscribeWithPriority(10, async () => {
        if (this.location.isCurrentPathEqualTo('/dashboard')) {
          App.exitApp();
        } else {
          window.history.back();
        }
      });

    })

    App.addListener('appUrlOpen', (event: URLOpenListenerEvent) => {
			this.zone.run(() => {
				const domain = 'kannadjanshree.com';
				const pathArray = event.url.split(domain);
				const appPath = pathArray.pop();
				if (appPath) {
          
					this.router.navigateByUrl(appPath);
				}
			});
		});

    this.platform.ready().then(async () => {
      if (this.platform.is('capacitor')) {
        try {
          await BarcodeScanner.isSupported();
          console.log('Barcode Scanner initialized successfully');
        } catch (error) {
          console.error('Error initializing Barcode Scanner:', error);
        }
      }
    });

  }
  navigateTo(page: string) {
    this.navCtrl.navigateForward(`/${page}`);
  }

  async openModal() {
    const modal = await this.modalController.create({
      component: ActionButtonsModalComponent,
      cssClass: 'custom-modal'
    });

    modal.onDidDismiss().then((detail:any) => {
      if (detail !== null && detail.data) {
        this.handleButtonClick(detail.data);
      }
    });

    return await modal.present();
  }

  handleButtonClick(buttonName: string) {
    console.log('Button clicked:', buttonName);
    // Handle the button click here
  }


}
