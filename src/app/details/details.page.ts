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

@Component({
  selector: 'app-details',
  templateUrl: './details.page.html',
  styleUrls: ['./details.page.scss'],
})
export class DetailsPage implements OnInit {
  public selectedOption: string = '';
  public remark: string = '';
  public scannedText: string = '';
  scannedResults: any;
  isStopDisabled=false;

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

  constructor(
    private navctrl: NavController,
    private alrtCtrlr: AlertController,
    private modalController: ModalController,
    private notificationService: NotificationService,
    private api: ApiService,
    private common: CommonService,
    private storageService: StorageService,
    private barcodeScannerService: BarcodeScannerService
  ) { }

  userDetails: any;
  pols: any;
  pols_storage:any;

  ionViewWillEnter() {
    console.log('ionViewWillEnter called');
    // Perform any necessary initialization here
    this.ngOnInit();
  
  }


  async ngOnInit() {
    const loading = await this.common.loading();


    
    this.tracker = localStorage.getItem('Is_Tracker_On') ? localStorage.getItem('Is_Tracker_On') : '';
    if (this.tracker == 'stop') {
      this.StopActivity()
    } else {

      loading.present();
      this.barcodeScannerService.initBarcodeScanner();
      loading.dismiss();
   

      const userId = localStorage.getItem('userID');
      const companyId = localStorage.getItem('companyId');
      const siteId = localStorage.getItem('siteId');
      const postdata = {
        siteId: siteId,
        companyId: companyId
      } as {
        siteId: string | null;
        companyId: string | null;
        N_Log_id?: string | null;
      };
      
      if (localStorage.getItem('n_log_id')) {
        console.log("nlogid there",localStorage.getItem('n_log_id') )
        postdata.N_Log_id = localStorage.getItem('n_log_id');
      }
      
      this.api.post('Loaction/Loc_details', postdata).subscribe(async (resp: any) => {
        if (resp.status) {
          loading.dismiss();
          this.pols = resp.userInf
          console.log('response perticular log', resp);
          this.pols_storage=await this.storageService.getCurrentLog();
          console.log('todays logs from details page  ',this.pols_storage);
        }
        loading.dismiss();
      });

      // window.location.reload();
    }


    // this.common.getAuthData().subscribe(data => {
    //   this.userDetails = data;
    //   console.log('userInfo =', data);
    // });

    // this.pols = await this.storageService.getCurrentLog();
    //console.log('pole list', this.pols);

    // this.api.get(`Loaction/UserLogInfo?userId=${userId}&CompanyId=${companyId}&SiteId=${siteId}&Log_Id=${logId}`).subscribe((resp: any) => {

    //   if (resp.status) {
    //     console.log('response perticular log', resp.userInf[0]);
    //   }
    // });

  }


  navigateTo(page: string) {
    this.navctrl.navigateForward(`/${page}`);
  }


  MapView() {
    this.navctrl.navigateForward('view-map');
  }

  async StopActivity() {
    const alert = await this.alrtCtrlr.create({
      header: 'Confirm Stop',
      message: 'Are you sure you want to Stop this Activity?',
      buttons: [
        {
          text: 'Cancel',
          role: 'cancel',
        },
        {
          text: 'Stop',
          handler: () => {

            this.isStopDisabled=true;

            this.openConfirmationModal()
          },
        },
      ],
    });

    await alert.present();
  }



  async goToScanner() {
    this.barcodeScannerService.scanBarcode().then(() => {
      this.scannedText = this.barcodeScannerService.getScannedData() || '';
      alert(`Scanned data from service: ${this.scannedText}`);
    });
    this.scannedResults = this.separateString(this.scannedText);
    console.log("this.scannedResults", this.scannedResults);
    this.scannedResults.timestamp
    localStorage.setItem('location_id', this.scannedResults.location_id);
    localStorage.setItem('location_name', this.scannedResults.location_name);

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

    modal.onDidDismiss().then(async (detail) => {
      if (detail.data) {

        let logId= localStorage.getItem('n_log_id');
          

        if (typeof logId === 'undefined' ||logId=='') {

          localStorage.removeItem('n_log_id');
          localStorage.setItem('Is_Tracker_On','stop');
          this.navctrl.navigateForward('dashboard').then(() => {
            window.location.reload();
          });
          let id = Number(localStorage.getItem('openedtrackerId'));
          this.notificationService.clearNotification(id);
          this.openConfirmationModal();
        
        } else{
        
            const loading = await this.common.loading();
            const userId = localStorage.getItem('userID');
            const companyId = localStorage.getItem('companyId');
            const siteId = localStorage.getItem('siteId');
            const n_log_id=localStorage.getItem('n_log_id');
            const last_location_id=localStorage.getItem('last_location_id');

                console.log('Confirmed with inputs:', detail.data);
                const data={
                  CompanyId: companyId,
                  Location_id:last_location_id,
                  N_Log_id:n_log_id,
                  SiteId: siteId,
                  Start: false,
                  Status: false,
                  UserID: userId,
                  UserName:"this.userName",
                  end: true,
                  Remarks: detail.data?.input1,
                  Reason: detail.data?.input2
                  }

                  this.api.post('Loaction/RegisterUserLoc',data ).subscribe(async (resp:any)=>{
                    loading.dismiss();

                    if(resp.status){
                      localStorage.removeItem('n_log_id');
                      this.common.notification('Location visit tracking ended successfully');
                      localStorage.setItem('Is_Tracker_On','stop');
                      let id = Number(localStorage.getItem('openedtrackerId'));
                      this.notificationService.clearNotification(id);
                      // this.openConfirmationModal();
                    // await this.storage.updateCurrentLog(this.pols_storage);
                      const alert = await this.alrtCtrlr.create({
                        header: 'Stopping Log',
                        message: 'Log Stopped    successfully',
                        buttons: ['Ok']
                      }); alert.present();
                      this.navctrl.navigateForward('dashboard');
                      // .then(() => {
                      //   window.location.reload();
                      // });
                    }
                    else{
                      this.common.notification('Error while  stopping the service ');

                    }
                    loading.dismiss();
                
                  });

        }
       
        // Handle the input data as needed
      }
    });

    return await modal.present();
  }




  handleRefresh(event:any) {
    setTimeout(() => {
      // Any calls to load data go here
      this.ngOnInit();
      event.target.complete();
    }, 5000);

  }




}
