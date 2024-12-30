import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { NotificationService } from '../shared/local-notifications/Notifications/notification.service';
import { AlertController, ModalController, NavController } from '@ionic/angular';
import { ConfirmationModalComponent } from '../shared/modal/confirmation-modal/confirmation-modal.component';
import { ApiService } from '../shared/services/api.service';
import { FormBuilder, FormGroup, RequiredValidator, Validators } from '@angular/forms';
import { CommonService } from '../shared/services/common.service';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';
import { BarcodeScannerService } from '../shared/services/barcode-service.service';
import { StorageService } from '../shared/services/storage.service';

@Component({
  selector: 'app-action-buttons-modal',
  templateUrl: './action-buttons-modal.component.html',
  styleUrls: ['./action-buttons-modal.component.scss']
})
export class ActionButtonsModalComponent implements OnInit {
  currentlogs: any;
  isTrackerOn : any;
  constructor(
    private notificationService: NotificationService,
    private navCtrl: NavController,
    private modalController: ModalController,
    private alrtCtrlr: AlertController,
    private api: ApiService,
    private fb: FormBuilder,
    private common: CommonService,
    private barcodeScannerService: BarcodeScannerService,
    private storageService: StorageService,
    private alertController: AlertController,
    private navctrl:NavController


  ) { }
  userInfo: any;
  public scannedText: string | null = null;

  NewLogForm = this.fb.group({
    SiteId: [null],//////on Init
    Start: [true],
    TotalPoll: [null, [Validators.required,]],
    locationId: [null],
    VisitedPoll: [null, [Validators.required]],
    lattitude: [null, [Validators.required]],
    longitude: [null, [Validators.required]],
    LogName: ['', [Validators.required]],
    DeviseId: [null],//////on Init
    Status: [true],
    Remarks: [''],
    location_Name: ['', [Validators.required]],
    UserID: ['', [Validators.required]],//////on Init
    UserName: [''],//////on Init
    CompanyId: [null],//////on Init
    end: [false],
    Reason: [''],
    N_Log_id: ['n/a'],
    File: [null as any as File | null],
  });

  ViewForm = false;
  timer: number = 10000;
  tracking = localStorage.getItem('Is_Tracker_On') == 'Started' ? 'Stop' : 'Start';
  @Output() buttonClicked = new EventEmitter<string>();


  ngOnInit(): void {
    this.common.getAuthData().subscribe(data => {
      let devise;
      this.common.getDeviceToken().subscribe(deviceinfo => {
        if (deviceinfo) {
          devise = deviceinfo.device_token;
        } else {
          devise = null;
        }
      });

      console.log('userInfo =', data);
      this.userInfo = data;
      this.NewLogForm.patchValue({
        SiteId: data.siteId,
        UserName: data.userName,
        UserID: data.userID,
        Reason: 'n/a',
        DeviseId: devise,
        CompanyId: data.companyId,
      });

    });
    this.barcodeScannerService.initBarcodeScanner();

    this.isTrackerOn = localStorage.getItem('Is_Tracker_On')
  }

  topPosition = 'calc((100% - 15%) - 250px)';

  async onButtonClick(buttonName: string) {
    const active = localStorage.getItem('Is_Tracker_On') != undefined ? localStorage.getItem('Is_Tracker_On') : '';
    if (buttonName == 'Start') {
      // this.startTest();
      this.tracking = 'Stop';
      this.startlog();
    }
    else if (buttonName == 'Stop') {

      localStorage.setItem('Is_Tracker_On', 'stop');
      this.tracking = 'Start';
     // this.navCtrl.navigateForward('details');

      this.StopActivity();
    }

    else if (buttonName == 'Scan') {
      this.modalController.dismiss();

      localStorage.getItem('Is_Tracker_On');


      if (active == 'stop' || active == '') {

        const alert = await this.alertController.create({
          header: 'Warning',
          message: 'No Tracking is started yet, please start a traking first.',
          buttons: ['OK']
        });

      } else {

        this.barcodeScannerService.scanBarcode().then(() => {
          this.scannedText = this.barcodeScannerService.getScannedData();
          alert(`Scanned data from service: ${this.scannedText}`);
          this.navCtrl.navigateForward('verification');

        });
        this.navCtrl.navigateForward('barcode-scanner');

      }


    } else if (buttonName == 'Map') {

      if (active == 'stop' || active == '') {

        const alert = await this.alertController.create({
          header: 'Warning',
          message: 'No Tracking is started yet, please start a traking first.',
          buttons: ['OK']
        });

      } else {

        this.modalController.dismiss();

        this.navCtrl.navigateForward('view-map');
      }

    } else if (buttonName == 'Incident') {
      this.modalController.dismiss();

      this.navCtrl.navigateForward('incident-list');
    } else if (buttonName == 'Alert') {
      this.modalController.dismiss();

      this.navCtrl.navigateForward('alert-list');

     
    }else{
      // if (active == 'stop' || active == '') {

      //   const alert = await this.alertController.create({
      //     header: 'Warning',
      //     message: 'No Tracking is started yet, please start a traking first.',
      //     buttons: ['OK']
      //   });

      // } else {
      //   this.modalController.dismiss();

      //   this.navCtrl.navigateForward('details');
      // }
    }

    this.buttonClicked.emit(buttonName);
  }



  startTest() {

    this.gettodaysLogs()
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
            let logId= localStorage.getItem('n_log_id');
          

            if (typeof logId === 'undefined' ||logId=='') {
              localStorage.removeItem('n_log_id');
              localStorage.setItem('Is_Tracker_On','stop');
              this.navctrl.navigateBack('dashboard');
              let id = Number(localStorage.getItem('openedtrackerId'));
              this.notificationService.clearNotification(id);
              this.openConfirmationModal();
            
            } else{



              const userId = localStorage.getItem('userID');
              const companyId = localStorage.getItem('companyId');
              const siteId = localStorage.getItem('siteId');
              const n_log_id=localStorage.getItem('n_log_id');
              const last_location_id=localStorage.getItem('last_location_id');
          
                  const data={
                    CompanyId: companyId,
                    Location_id:last_location_id,
                    N_Log_id:n_log_id,
                    SiteId: siteId,
                    Start: false,
                    Status: false,
                    UserID: userId,
                    UserName:"",
                    end: true
                    }
          
                    this.api.post('Loaction/RegisterUserLoc',data ).subscribe(async (resp:any)=>{
  
                      localStorage.removeItem('n_log_id');
                      localStorage.setItem('Is_Tracker_On','stop');
                      this.navctrl.navigateBack('dashboard');
                      let id = Number(localStorage.getItem('openedtrackerId'));
                      this.notificationService.clearNotification(id);
                      this.openConfirmationModal();
                    });
  
  


            }

       
          },
        },
      ],
    });

    await alert.present();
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
        this.modalController.dismiss();
        console.log('Confirmed with inputs:', detail.data);
        // Handle the input data as needed
      }
    });
    return await modal.present();
  }


  gettodaysLogs() {
    this.api.post('Loaction/Loc_details').subscribe((resp: any) => {
      if (resp.status) {
        localStorage.setItem('Is_Tracker_On', 'Started');

        this.notificationService.scheduleNotification('First round started ', this.timer);
        this.common.notification('new Log Started Successfully');
        this.storageService.setCurrentLog(resp.userInf);
        this.navCtrl.navigateForward('details');
        this.modalController.dismiss();

      }
    });

    this.navCtrl.navigateForward('details');

  }



  async startlog() {
    const loading = await this.common.loading();
    localStorage.setItem('Tracking_id', '12345xx');
    localStorage.setItem('Is_Tracker_On', 'Started');
    this.notificationService.scheduleNotification('First round started ', this.timer);
    this.common.notification('new Log Started Successfully');
    const companyId = localStorage.getItem('companyId');
    const siteId = localStorage.getItem('siteId');
    let total_poll = 1;
    this.api.post('Loaction/Loc_details', { siteId: siteId, companyId: companyId }).subscribe(async (resp: any) => {
      if (resp.status) {
        loading.dismiss();
        this.currentlogs = await resp.userInf.map((element: any) => {
          total_poll = element.totalPoll;
          return { ...element, is_visited: false,visitedDateTime:Date };
        });
        localStorage.setItem('total_pole', String(total_poll));
        localStorage.setItem('visited_pole', "0");
        await this.storageService.setCurrentLog(this.currentlogs);
        const data111 = await this.storageService.getCurrentLog();
        console.log('todays logs from  action button ', data111);
      }
      loading.dismiss();

    });

    this.modalController.dismiss();
    this.navCtrl.navigateForward('details');

  }

  async capturePhoto() {
    try {
      const image = await Camera.getPhoto({
        quality: 90,
        allowEditing: false,
        resultType: CameraResultType.DataUrl,
        source: CameraSource.Camera,
        // specify the format
      });

      if (image.dataUrl) {
        const blob = this.dataURLToBlob(image.dataUrl);
        const file = new File([blob], 'photo.png', { type: 'image/png' });
        this.NewLogForm.patchValue({ File: file });
        this.NewLogForm.get('File')?.updateValueAndValidity();
      }
    } catch (error) {
      console.error('Error capturing photo', error);
    }
  }

  dataURLToBlob(dataUrl: string): Blob {
    const byteString = atob(dataUrl.split(',')[1]);
    const mimeString = dataUrl.split(',')[0].split(':')[1].split(';')[0];
    const arrayBuffer = new ArrayBuffer(byteString.length);
    const intArray = new Uint8Array(arrayBuffer);
    for (let i = 0; i < byteString.length; i++) {
      intArray[i] = byteString.charCodeAt(i);
    }
    return new Blob([intArray], { type: mimeString });
  }


}
