import { Component, OnInit } from '@angular/core';
import { ActionButtonsModalComponent } from '../action-buttons-modal/action-buttons-modal.component';
import { ModalController, NavController } from '@ionic/angular';
import { ActivatedRoute, Router ,NavigationEnd} from '@angular/router';
import { filter } from 'rxjs/operators';
import { PageService } from '../shared/services/page_set/page.service';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss'],
})
export class FooterComponent  implements OnInit {
  tracker: any;

  constructor( 
      private modalController:ModalController,
      private navCtrl:NavController,
      private activatedRoute:ActivatedRoute,
      private router: Router,
      private pageService:PageService

  ) { }

  currentPage:any;

  ngOnInit() {

    

    this.pageService.currentPage$.subscribe(pageName => {
      this.currentPage = pageName;
      // You can perform additional actions here based on the page name
      console.log('Current page in footer:', this.currentPage);
    });


  }


  navigateTo(page: string) {
    this.tracker= localStorage.getItem('Is_Tracker_On')?localStorage.getItem('Is_Tracker_On'):'';

    if(this.tracker=='Started'){
      this.navCtrl.navigateRoot('details');
    }else{
    this.navCtrl.navigateForward(`/${page}`);

    }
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
