import { Component, ViewChild } from '@angular/core';
import { ActionSheetController, AlertController, IonicSafeString, ModalController, NavController } from '@ionic/angular';
import { ActionButtonsModalComponent } from '../action-buttons-modal/action-buttons-modal.component';
import { LocationService } from '../shared/services/location-service';
import { Camera, CameraResultType, CameraSource } from "@capacitor/camera";
import { FilePicker } from "@capawesome/capacitor-file-picker";
import { Directory, Encoding, Filesystem } from '@capacitor/filesystem';
import { ApiService } from 'src/app/shared/services/api.service';
import { HttpClient, HttpHeaders, HttpParams } from "@angular/common/http";
import { ImageUploadService } from '../shared/services/upload.service';
import { CommonService } from '../shared/services/common.service';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
@Component({
  selector: 'app-incident-list',
  templateUrl: './incident-list.page.html',
  styleUrls: ['./incident-list.page.scss'],
})
export class IncidentListPage {
  isImageVisible: any;

  @ViewChild('fileInput', { static: false }) fileInput: any;
  userDet: any;
  incidents: any[] = []
  isEditing = false;
  isAdding = false;
  currentIncident = { location_Name: '', status: 'Active', dateTime: '', description: '', latitude: '', longitude: '', photoUrl: '' };
  currentIndex = -1;
  latitude = 0;
  longitude = 0;
  errorDescription: string | null = null;
  imgg: any;
  imageUrl: string = '';
  companyId: any;
  userName: any;
  userID: any;
  siteId: any;
  disablebutton: boolean = false;
  imageAlertMessage!: SafeHtml;
  viewingImage: any;

  constructor(
    private alertController: AlertController,
    private nvctrl: NavController,
    private modalController: ModalController,
    private location: LocationService,
    private actSheet: ActionSheetController,
    private api: ApiService,
    private http: HttpClient,
    private common: CommonService,
    private imageUploadService: ImageUploadService,
    private sanitizer: DomSanitizer

  ) { }
  async ngOnInit(): Promise<void> {
    //Called after the constructor, initializing input properties, and the first call to ngOnChanges.
    //Add 'implements OnInit' to the class.
    //throw new Error('Method not implemented.');
    try {
      const position = await this.location.getCurrentPosition();

      if (position) {
        this.latitude = position.coords.latitude;
        this.longitude = position.coords.longitude;
        this.currentIncident.latitude = String(this.latitude);
        this.currentIncident.longitude = String(this.longitude);

        console.log("Position :", position.coords)
      } else {
        this.errorDescription = 'Unable to get location.';
      }
    } catch (error) {
      this.errorDescription = 'Error retrieving location.';
      console.error(error);
    }

    this.userID = localStorage.getItem('userID');
    this.companyId = Number(localStorage.getItem('companyId'));
    this.siteId = Number(localStorage.getItem('siteId'));


    this.common.getAuthData().subscribe(data => {
      console.log('userInfo =', data);

      this.userDet = data
      this.userName = this.userDet.userName;

    });
    this.getIncidentLists();
  }

  async getIncidentLists() {
    const loading = await this.common.loading();
    loading.present();
    this.api.get(`Admin/GetIncident?companyId=${this.companyId}&siteId=${this.siteId}&userId=${this.userID.toString()}`).subscribe((resp) => {
      console.log(resp);
      loading.dismiss();
      this.incidents = resp;
    },
      (err) => {
        console.log(err);
      }
    );
  }
  addIncident() {
    this.isAdding = true;
    this.isEditing = false;
    // this.currentIncident = { location_Name: '', status: '', dateTime: '', description: '',latitude:'',longitude:'' };
  }

  editIncident(index: number) {
    this.isEditing = true;
    this.isAdding = false;
    this.currentIncident = { ...this.incidents[index] };
    this.currentIndex = index;
  }
  photo: any = null;
  selectedFile: File | null = null;
  imageSrc: string | ArrayBuffer | null = null;
  fileDetails: any = {
    clientDoc: {}
  };
  submitFlag: boolean = false;



  async saveIncident() {
    if (this.isAdding) {
      const incidentReport = {
        locationName: this.currentIncident.location_Name || '',
        SiteId: this.siteId.toString(),
        UserId: this.userID.toString(),
        Latitude: this.latitude.toString(),
        Longitude: this.longitude.toString(),
        status: "true",//this.currentIncident.status,
        CompanyId: this.companyId.toString(),
        description: this.currentIncident.description,
        PhotoUrl: this.imageUrl !== '' ? this.imageUrl : null,
        dateTime: new Date()
      };
      this.currentIncident.dateTime = String(new Date());
      this.currentIncident.photoUrl = this.imageUrl !== '' ? this.imageUrl : '';


      const loading = await this.common.loading();

      loading.present();
      this.api.post('Admin/UpsertIncidentReport', incidentReport).subscribe(async (resp) => {
        console.log(resp);
        if (resp.status) {
          this.getIncidentLists();
          this.common.notification(resp.message);
          const alert = await this.alertController.create({
            header: 'Success',
            subHeader: 'Important message',
            message: 'Incident Added Successfully.',
            buttons: ['OK']
          });

          await alert.present();
          console.log(this.currentIncident);
          this.incidents.push(this.currentIncident);
          this.currentIncident = { location_Name: '', status: 'Active', dateTime: '', description: '', latitude: '', longitude: '', photoUrl: '' };

        } else {
          this.common.notification(resp.message);
        }
        loading.dismiss();

      });

    } else if (this.isEditing) {
      this.incidents[this.currentIndex] = this.currentIncident;
    }

    this.isAdding = false;
    this.isEditing = false;
    //this.currentIncident = { location_Name: '', status: '', dateTime: '',  description: '',latitude:'',longitude:'' };
    this.currentIndex = -1;
  }



  cancelEdit() {
    this.isAdding = false;
    this.isEditing = false;
    // this.currentIncident = { location_Name: '', status: '', dateTime: '', description: '',latitude:'',longitude:'' };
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
      } else if (source === 'gallery') {
        image = await Camera.getPhoto({
          quality: 90,
          allowEditing: true,
          resultType: CameraResultType.DataUrl,
          source: CameraSource.Photos
        });
      }
      if (image) {
        try {
          this.photo = image;
          //           const file = this.photo;
          //   const reader = new FileReader();
          //   reader.onload = () => {
          //     const base64String = reader.result as string;
          //     const fileData = {
          // fileName: file.name,
          //       fileType: file.type,
          //       base64: base64String.split(',')[1], // Remove the data URL part
          //     };
          //     this.uploadFile(fileData);
          //   };
          //   reader.readAsDataURL(file);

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
            this.imageUrl = url.toString();
            this.disablebutton = true;
            loading.dismiss();

          }
        } catch (error) {
          console.error('Error selecting photo:', error);
        }
      }

    } catch (error) {
      console.error('Error selecting photo:', error);
    }
  }

  cancelImage() {

    this.disablebutton = false;
    this.imageUrl = '';
  }

  // async imgOption(source: string) {
  //   try {
  //     let image;
  //     if (source === 'camera') {
  //       image = await Camera.getPhoto({
  //         quality: 90,
  //         allowEditing: true,
  //         resultType: CameraResultType.DataUrl,
  //         source: CameraSource.Camera
  //       });
  //     } else if (source === 'gallery') {
  //       image = await Camera.getPhoto({
  //         quality: 90,
  //         allowEditing: true,
  //         resultType: CameraResultType.DataUrl,
  //         source: CameraSource.Photos
  //       });
  //     }
  //     if (image) {
  //       try {
  //         // Assuming `image` is an object with a `dataUrl` property
  //         const dataUrl = image.dataUrl || '';

  //         // Extract base64 string from the data URL
  //         const base64String = dataUrl.split(',')[1];

  //         const fileData = {
  //           fileName: `image.${image.format}`, // Provide a filename with the correct extension
  //           fileType: `image/${image.format}`, // Provide the correct file type
  //           base64: base64String, // Base64 string
  //         };

  //         this.uploadFile(fileData);
  //       } catch (error) {
  //         console.error("Error processing the image:", error);
  //       }

  //     }
  //   } catch (error) {
  //     console.error('Error selecting photo:', error);
  //   }
  // }

  private base64ToBlob(base64Data: string, contentType: string): Blob {
    const byteCharacters = atob(base64Data);
    const byteNumbers = new Array(byteCharacters.length);

    for (let i = 0; i < byteCharacters.length; i++) {
      byteNumbers[i] = byteCharacters.charCodeAt(i);
    }

    const byteArray = new Uint8Array(byteNumbers);
    return new Blob([byteArray], { type: contentType });
  }


  uploadFile(fileData: any) {
    this.http.post('http://localhost:3001/upload-base64', fileData).subscribe(
      response => { console.log('Upload successful', response); },
      error => { console.error('Upload failed', error); }
    );
  }


  presentAlertWithImage(path: any) {
    this.isImageVisible = true;
    this.viewingImage = path
  }

  // Hide the image popup
  hideImage() {
    this.isImageVisible = false;
  }


  async presentAlertWithImage1(path: any) {



    const alert = await this.alertController.create({
      header: 'Alert with Image',
      message: new IonicSafeString(`
        <div style="text-align: center;">
          <img src="https://firebasestorage.googleapis.com/v0/b/qrapp-c02b1.appspot.com/o/images%2F1727795179216.jpeg?alt=media&token=0e0b6df7-c780-494c-a99d-c0e85ed9af38" alt="Image" />
          <p>This is an alert with an image!</p>
        </div>
      `),
      buttons: ['OK']
    });

    await alert.present();
  }








}