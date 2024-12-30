import { Component, OnInit } from '@angular/core';
import { ActionSheetController, AlertController, ModalController, NavController } from '@ionic/angular';
import { ActionButtonsModalComponent } from '../action-buttons-modal/action-buttons-modal.component';
import { LocationService } from '../shared/services/location-service';
import { Camera, CameraResultType, CameraSource } from "@capacitor/camera";
import { FilePicker } from "@capawesome/capacitor-file-picker";
import { Directory, Encoding, Filesystem } from '@capacitor/filesystem';
import { ApiService } from 'src/app/shared/services/api.service';
import { HttpClient, HttpHeaders, HttpParams } from "@angular/common/http";
import { ImageUploadService } from '../shared/services/upload.service';
import { CommonService } from '../shared/services/common.service';
import { SafeHtml } from '@angular/platform-browser';
 
@Component({
  selector: 'app-alert-list',
  templateUrl: './alert-list.page.html',
  styleUrls: ['./alert-list.page.scss'],
})
export class AlertListPage implements OnInit {
  imageUrl: string = ''
  incidents : any [] = []
  isEditing = false;
  isAdding = false;
  currentIncident = { location_Name: '', status, dateTime: '',  description: '',latitude:'',longitude:'', photoUrl:'' };
  userDet: any;
 
  //currentIncident = { location_Name: '', Status: '', date: '', time: '', Description: '' };
  currentIndex = -1;
  latitude: number | null = null;
  longitude: number | null = null;
  errorDescription: string | null = null;
  imgg: any;
  companyId: any;
  userID: any ;
  siteId: any;
  disablebutton: boolean=false; 
  imageAlertMessage!: SafeHtml;  
  viewingImage: any;
  isImageVisible: boolean=false;

  constructor(private alertController: AlertController, private nvctrl: NavController, private modalController: ModalController, private location: LocationService, private actSheet: ActionSheetController, private api: ApiService, private http: HttpClient,
    private imageUploadService: ImageUploadService,private common:CommonService) { }
  async ngOnInit(): Promise<void> {
    //Called after the constructor, initializing input properties, and the first call to ngOnChanges.
    //Add 'implements OnInit' to the class.
    //throw new Error('Method not implemented.');
    try {
      const position = await this.location.getCurrentPosition();
 
      if (position) {
        this.latitude = position.coords.latitude;
        this.longitude = position.coords.longitude;

        this.currentIncident.latitude=String(position.coords.latitude);
        this.currentIncident.longitude=String(position.coords.longitude);

        console.log("Position :", position.coords)


      } else {
        this.errorDescription = 'Unable to get location.';
      }
    } catch (error) {
      this.errorDescription = 'Error retrieving location.';
      console.error(error);
    }
    this.userID = localStorage.getItem('userID');
    this.companyId = localStorage.getItem('companyId');
    this.siteId = localStorage.getItem('siteId');
    console.log('inputs',this.siteId,this.companyId)
    this.common.getAuthData().subscribe(data => {
      console.log('userInfo =',data) ;
       this.userDet=data
     });  
     this.getIncidentLists();
  }
 
  addIncident() {
    this.isAdding = true;
    this.isEditing = false;
   // this.currentIncident = { location_Name: '', status: '', dateTime: '',  description: '' };
 
  }
  photo: any = null;
 
  editIncident(index: number) {
    this.isEditing = true;
    this.isAdding = false;
    this.currentIncident = { ...this.incidents[index] };
    this.currentIndex = index;
  }
 
  async getIncidentLists() {
    const loading = await this.common.loading();
    loading.present();
    this.api.get(`Admin/GetAlert?companyId=${this.companyId.toString()}&siteId=${this.siteId.toString()}&userId=${this.userID.toString()}`).subscribe( (resp) => {
      console.log(resp);
      loading.dismiss();
      this.incidents = resp;
    },
    (err) => {
      console.log(err);
    }
  );
  }
 
  async saveIncident() {
    const loading = await this.common.loading();
    if (this.isAdding) {
      const AlertReport = {
        LocationName: this.currentIncident.location_Name,
        SiteId: this.siteId,
        UserId: this.userID,
        Latitude: this.latitude,
        Longitude: this.longitude,
        Status: "true", //this.currentIncident.status,
        CompanyId: this.companyId,
        Description: this.currentIncident.description,
        PhotoUrl: this.imageUrl !== '' ? this.imageUrl : null
      };
      this.currentIncident.dateTime=String(new Date());
      this.currentIncident.photoUrl=this.imageUrl !== '' ? this.imageUrl : '';
      loading.present();
      this.api.post('Admin/UpsertAlert', AlertReport).subscribe((resp) => {
        console.log(resp);
        if(resp.status){
          this.getIncidentLists();
          this.common.notification(resp.message);
          this.currentIncident = { location_Name: '', status: 'Active', dateTime: '', description: '', latitude: '', longitude: '', photoUrl: '' };

        }else{
          this.common.notification(resp.message);
        }
        loading.dismiss();

      });
      this.incidents.push(this.currentIncident);
    } else if (this.isEditing) {
      this.incidents[this.currentIndex] = this.currentIncident;
    }
    this.isAdding = false;
    this.isEditing = false;
    //this.currentIncident = { location_Name: '', status: '', dateTime: '',  description: '' };
    this.currentIndex = -1;
  }
 
  cancelEdit() {
    this.isAdding = false;
    this.isEditing = false;
   // this.currentIncident = { location_Name: '', status: '', dateTime: '', description: '' };
    this.currentIndex = -1;
  }
 
  async confirmDelete(index: number) {
    const alert = await this.alertController.create({
      header: 'Confirm Delete',
      message: 'Are you sure you want to delete this incident?',
      buttons: [
        {
          text: 'Cancel',
          role: 'cancel',
        },
        {
          text: 'Delete',
          handler: () => {
            this.deleteIncident(index);
          },
        },
      ],
    });
 
    await alert.present();
  }
 
  deleteIncident(index: number) {
    this.incidents.splice(index, 1);
  }
 
  searchIncident() {
    console.log('Search button clicked');
    // Open search bar or navigate to search page
    // this.router.navigate(['/search-incident']);
  }
 
 
  navigateTo(page: string) {
    this.nvctrl.navigateForward(`/${page}`);
  }
 
 
 
 
 
 
  async openModal() {
    const modal = await this.modalController.create({
      component: ActionButtonsModalComponent,
      cssClass: 'custom-modal'
    });
 
    modal.onDidDismiss().then((detail: any) => {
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
 
 
  async showImgOption() {
    const actSheet = await this.actSheet.create({
      header: "Profile Image",
      mode: "ios",
      buttons: [
        {
          text: "Camera",
          data: { action: "camera" },
          handler: () => this.imgOption("camera"),
        },
        // {
        //   text: "Gallery",
        //   handler: () => this.imgOption("gallery"),
        // },
        {
          text: "Cancel",
          role: "cancel",
          data: { action: "cancel" }
        }
      ]
    });
 
    await actSheet.present();
  }
 
  async imgOption(source: string) {
    try {
      let image;
      if (source === 'camera') {
        image = await Camera.getPhoto({
          quality: 90,
          allowEditing: false,
          resultType: CameraResultType.DataUrl,
          source: CameraSource.Camera
        });
       } 
       //else if (source === 'gallery') {
      //   image = await Camera.getPhoto({
      //     quality: 90,
      //     allowEditing: true,
      //     resultType: CameraResultType.DataUrl,
      //     source: CameraSource.Photos
      //   });
      // }
      if (image) {
        try {
          this.photo = image;
          if (this.photo) {
            const loading = await this.common.loading();
            loading.present();
            // Remove metadata (data:image/jpeg;base64,)
            const base64Data = this.photo.dataUrl.split(',')[1];
            const contentType = `image/${this.photo.format}`; // e.g., 'image/jpeg'
            const blob = this.base64ToBlob(base64Data, contentType);
            // Upload to Firebase
            const url = await this.imageUploadService.uploadImage(blob);
            console.log('Photo uploaded:', url);
            loading.dismiss();
            this.imageUrl = url.toString();
          }
        } catch (error) {
          console.error('Error selecting photo:', error);
        }
      }
 
    } catch (error) {
      console.error('Error selecting photo:', error);
    }
  }
 
  cancelImage(){

    this.disablebutton=false;
    this.imageUrl='';
  }


 
  private base64ToBlob(base64Data: string, contentType: string): Blob {
    const byteCharacters = atob(base64Data);
    const byteNumbers = new Array(byteCharacters.length);
 
    for (let i = 0; i < byteCharacters.length; i++) {
      byteNumbers[i] = byteCharacters.charCodeAt(i);
    }
 
    const byteArray = new Uint8Array(byteNumbers);
    return new Blob([byteArray], { type: contentType });
  }
 

  presentAlertWithImage( path:any) {
    this.isImageVisible = true;
    this.viewingImage=path
  }

  // Hide the image popup
  hideImage() {
    this.isImageVisible = false;
  }



 
}