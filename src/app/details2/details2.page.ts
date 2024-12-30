import { Component, OnInit } from '@angular/core';
import { AlertController, ModalController, NavController } from '@ionic/angular';
import { ActionButtonsModalComponent } from '../action-buttons-modal/action-buttons-modal.component';
import { OptionsModalComponent } from '../shared/modal/options-modal.component';
import { ConfirmationModalComponent } from '../shared/modal/confirmation-modal/confirmation-modal.component';
import { NotificationService } from '../shared/local-notifications/Notifications/notification.service';
import { ApiService } from '../shared/services/api.service';
import { CommonService } from '../shared/services/common.service';
import { StorageService } from '../shared/services/storage.service';
import { BarcodeScannerService } from '../shared/services/barcode-service.service';
import { ActivatedRoute } from '@angular/router';
@Component({
  selector: 'app-details2',
  templateUrl: './details2.page.html',
  styleUrls: ['./details2.page.scss'],
})
export class Details2Page implements OnInit {
  public selectedOption: string = '';
  public remark: string = '';
  public scannedText: string = '';
  scannedResults: any
  stations = [
    {
      ststus: 'success',
      statusIcon: 'checkmark-circle',
      statusColor: 'success',
      name: 'Panipat Jn',
      timeIn: 'Exp. 09:47',
      timeOut: 'Exp. 09:49',
      duration: '2 m',
      delay: '3:47 hrs delay'
    },
    {
      ststus: 'failed',
      statusIcon: 'close-circle',
      statusColor: 'danger',
      name: 'Panipat Jn',
      timeIn: 'Exp. 09:47',
      timeOut: 'Exp. 09:49',
      duration: '2 m',
      delay: '3:47 hrs delay'
    }, {
      ststus: 'success',
      statusIcon: 'checkmark-circle',
      statusColor: 'success',
      name: 'Panipat Jn',
      timeIn: 'Exp. 09:47',
      timeOut: 'Exp. 09:49',
      duration: '5 m',
      delay: '3:47 hrs delay'
    }, {
      ststus: 'failed',
      statusIcon: 'close-circle',
      statusColor: 'danger',
      name: 'Panipat Jn',
      timeIn: 'Exp. 09:47',
      timeOut: 'Exp. 09:49',
      duration: '2 m',
      delay: '3:47 hrs delay'
    },
    {
      ststus: 'processing',
      statusIcon: 'time',
      statusColor: 'warning',
      name: 'Dhoda Khedi',
      timeIn: 'Exp. 11:14',
      timeOut: '',
      duration: '',
      delay: '3:45 hrs delay'
    },
    {
      ststus: 'success',
      statusIcon: 'checkmark-circle',
      statusColor: 'success',
      name: 'Panipat Jn',
      timeIn: 'Exp. 09:47',
      timeOut: 'Exp. 09:49',
      duration: '2 m',
      delay: '3:47 hrs delay'
    },
    {
      ststus: 'success',
      statusIcon: 'checkmark-circle',
      statusColor: 'success',
      name: 'Panipat Jn',
      timeIn: 'Exp. 09:47',
      timeOut: 'Exp. 09:49',
      duration: '2 m',
      delay: '3:47 hrs delay'
    }, {
      ststus: 'success',
      statusIcon: 'checkmark-circle',
      statusColor: 'success',
      name: 'Panipat Jn',
      timeIn: 'Exp. 09:47',
      timeOut: 'Exp. 09:49',
      duration: '2 m',
      delay: '3:47 hrs delay'
    }, {
      ststus: 'success',
      statusIcon: 'checkmark-circle',
      statusColor: 'success',
      name: 'Panipat Jn',
      timeIn: 'Exp. 09:47',
      timeOut: 'Exp. 09:49',
      duration: '2 m',
      delay: '3:47 hrs delay'
    },
    {
      ststus: 'processing',
      statusIcon: 'time',
      statusColor: 'warning',
      name: 'Dhoda Khedi',
      timeIn: 'Exp. 11:14',
      timeOut: '',
      duration: '',
      delay: '3:45 hrs delay'
    },
    // Add other stations here...
  ];
  tracker: any;
  details: any;
  currentlogs: any;
  N_Log_id = ''
  constructor(
    private navctrl: NavController,
    private alrtCtrlr: AlertController,
    private modalController: ModalController,
    private notificationService: NotificationService,
    private api: ApiService,
    private common: CommonService,
    private storageService: StorageService,
    private barcodeScannerService: BarcodeScannerService,
    private route: ActivatedRoute
  ) { }

  userDetails: any;
  pols: any;
  pols_storage:any;
  async ngOnInit() {
    const loading = await this.common.loading();
    this.route.queryParams.subscribe(params => {
      const log_id = params['log_id'];
      console.log(log_id); // Use the log_id as needed
      this.N_Log_id = log_id;
    });
loading.present();
    // const userId = localStorage.getItem('userID');
    // const companyId = localStorage.getItem('companyId');
    // const siteId = localStorage.getItem('siteId');

    this.details = localStorage.getItem('details_od_logid') ? localStorage.getItem('details_od_logid') : '';
    if (this.details != 'stop') {

      const companyId = localStorage.getItem('companyId');
      const siteId = localStorage.getItem('siteId');
      const postdata = {
        siteId: siteId,
        companyId: companyId,
      } as {
        siteId: string | null;
        companyId: string | null;
        N_Log_id?: string | null;
      };
      
      if (this.N_Log_id) {
        console.log("nlogid there",localStorage.getItem('details_od_logid') )
        postdata.N_Log_id = this.N_Log_id //localStorage.getItem('details_od_logid');
      }
    this.pols_storage=await this.storageService.getCurrentLog();
    // Make sure the rest of the logic runs after the API call completes
    this.api.post('Loaction/Loc_details', postdata).subscribe(async (resp: any) => {
      if (resp.status) {
        this.pols = resp.userInf;
        console.log('Response:', resp);
          loading.dismiss();
          // this.pols = resp.userInf
          this.currentlogs= await resp.userInf;
        }
        loading.dismiss();
      });
    }
   
    }





  navigateTo(page: string) {
    this.navctrl.navigateForward(`/${page}`);
  }


  MapView() {
    this.navctrl.navigateForward('view-map2');
  }


  



  separateString(inputString: string) {
    const [location_id, location_name, latitude, longitude] = inputString.split('_');

    return {
      location_id,
      location_name,
      latitude,
      longitude
    };

  }


  public async openOptionsModal(): Promise<void> {
    const modal = await this.modalController.create({
      component: OptionsModalComponent,
    });

    await modal.present();

    const { data } = await modal.onWillDismiss();
    this.selectedOption = data?.selectedOption;
    this.remark = data?.remark;
    console.log('Selected Option:', this.selectedOption);
    console.log('Remark:', this.remark);
  }

  async openConfirmationModal() {
    const modal = await this.modalController.create({
      component: ConfirmationModalComponent,
      cssClass: 'custom-modal1',
      componentProps: {
        message: 'Please confirm your action with the required inputs'
      }
    });

    modal.onDidDismiss().then((detail) => {
      if (detail.data) {
        console.log('Confirmed with inputs:', detail.data);
        // Handle the input data as needed
      }
    });

    return await modal.present();
  }









}
