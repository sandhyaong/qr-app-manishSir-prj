import { Component, OnInit } from '@angular/core';
import { Camera, CameraDirection, CameraResultType, CameraSource } from "@capacitor/camera";
import { ActionSheetController, AlertController, NavController } from "@ionic/angular";
import { FilePicker } from "@capawesome/capacitor-file-picker";
import { FormBuilder } from '@angular/forms';
import { Filesystem, Directory, Encoding } from '@capacitor/filesystem';
import { StorageService } from '../shared/services/storage.service';
import { ImageUploadService } from '../shared/services/upload.service';
import { LocationService } from '../shared/services/location-service';
import { ApiService } from '../shared/services/api.service';
import { CommonService } from '../shared/services/common.service';
import { NotificationService } from '../shared/local-notifications/Notifications/notification.service';
import { Location } from '@angular/common';

@Component({
  selector: 'app-verification',
  templateUrl: './verification.page.html',
  styleUrls: ['./verification.page.scss'],
})
export class VerificationPage implements OnInit {
  profile: any;
  imageUrl: string = '';
  photo: any;
  photoUrl: any;
  latitude: any;
  longitude: any;
  location_id: any | null;
  location_name: any | null;
  userDetails: any;
  userID: any;
  companyId: any;
  siteId: any;
  logId: any | null;
  userName: any;
  pols: any;
  inTime: any;
  pols_storage: any;
  disablebutton: boolean = false;
  remark: string = '';
  constructor(
    private fb: FormBuilder,
    private actSheet: ActionSheetController,
    private alert: AlertController,
    private navCtrl: NavController,
    private storage: StorageService,
    private imageUploadService: ImageUploadService,
    private location: LocationService,
    private api: ApiService,
    private common: CommonService,
    private storageService: StorageService,
    private notificationService: NotificationService

  ) { }

  async ngOnInit() {
    // this.stopTracking("20241027135232");
    const position = await this.location.getCurrentPosition();
    if (position) {
      this.latitude = position.coords.latitude;
      this.longitude = position.coords.longitude;
      console.log("Position :", position.coords)
    } else {
      // this.errorDescription = 'Unable to get location.';
      console.log('Unable to get location.');
    }

    this.location_id = localStorage.getItem('location_id') ? localStorage.getItem('location_id') : null;
    this.location_name = localStorage.getItem('location_name') ? localStorage.getItem('location_name') : null;

    console.log(' this.location_id', this.location_id);
    console.log('this.location_name', this.location_name);

    this.inTime = new Date();

    this.common.getAuthData().subscribe((data: any) => {
      this.userDetails = data;
      console.log('userInfo =', data);
    });

    this.userID = localStorage.getItem('userID');
    this.userName = localStorage.getItem('userName')?.replace(/^"|"$/g, '');;
    this.companyId = localStorage.getItem('companyId');
    this.siteId = localStorage.getItem('siteId');

    this.pols_storage = await this.storageService.getCurrentLog();

    console.log('todays logs from verification page  ', this.pols_storage);


    this.api.post('Loaction/Loc_details', { siteId: this.siteId, companyId: this.companyId }).subscribe((resp: any) => {
      if (resp.status) {
        this.pols = resp.userInf;
        console.log('response perticular log', resp);
      }
    });

  }

  async getUpdatedLocations() {
    this.api.post('Loaction/Loc_details', { siteId: this.siteId, companyId: this.companyId }).subscribe((resp: any) => {
      if (resp.status) {
        this.pols = resp.userInf;
        console.log('response perticular log', resp);
      }
    });

  }

  async showImgOption() {
    const actSheet = await this.actSheet.create({
      header: "Capture Photo",
      mode: "ios",
      buttons: [
        {
          text: "Camera",
          data: { action: "camera" },
          handler: () => this.imgOption("camera"),
        },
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
          allowEditing: false,
          resultType: CameraResultType.DataUrl,
          source: CameraSource.Photos,
          direction: CameraDirection.Front // Opens the front camera

        });
      }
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

  private base64ToBlob(base64Data: string, contentType: string): Blob {
    const byteCharacters = atob(base64Data);
    const byteNumbers = new Array(byteCharacters.length);

    for (let i = 0; i < byteCharacters.length; i++) {
      byteNumbers[i] = byteCharacters.charCodeAt(i);
    }

    const byteArray = new Uint8Array(byteNumbers);
    return new Blob([byteArray], { type: contentType });
  }

  async uploadImg(resp: any) {
    const base64Data = resp.dataUrl.split(',')[1]; // Extract base64 data
    const fileName = `profile_image.${resp.format}`;

    try {
      // Save the file
      await Filesystem.writeFile({
        path: fileName,
        data: base64Data,
        directory: Directory.Data,
        encoding: Encoding.UTF8,
      });
      console.log('File saved:', fileName);

      // Optionally, display a confirmation message
      const alert = await this.alert.create({
        header: 'Success',
        message: 'Image has been successfully uploaded and saved!',
        buttons: ['OK'],
      });
      await alert.present();
    } catch (e) {
      const error = e as Error; // Type assertion

      console.error('Unable to save file', error);

      // Detailed error logging
      if (error.message) {
        console.error('Error message:', error.message);
      }

      const alert = await this.alert.create({
        header: 'Error',
        message: 'There was an error saving the image. Please try again.',
        buttons: ['OK'],
      });
      await alert.present();
    }
  }

  viewMap() {
    this.navCtrl.navigateForward('view-map');
  }




  async updatePoleVisit() {

    try {
      if (this.imageUrl.length <= 0 || this.imageUrl == '') {
        this.common.notification('Please Upload Photo! ');
        return
      }
      const pols = this.pols;
      console.log('current trcking list ', pols);
      const scanedPole = await this.pols_storage.find((item: any) => item.locationId == this.location_id);
      const total = pols.length;
      const n_log_id = localStorage.getItem('n_log_id') ? localStorage.getItem('n_log_id') : '';
      const visited = this.pols_storage.filter((item: any) => { item.is_visited == true });
      let start = true;
      let end = true;
      let status = true;
      console.log("visited length", visited.length)
      console.log("total", total)
      if (visited.length == total) {
        start = false;
        end = true;
        status = false;
      } else if (visited.length < 1) {
        start = true;
        end = false;
      } else {
        start = true;
        end = true;
      }

      console.log('inputdata....', n_log_id == 'undefined' ? '' : n_log_id, '....', scanedPole, '...', 'CompanyId :', this.companyId,
        'SiteId:', this.siteId,
        'UserID :', this.userID, 'his.userName', this.userName)
      const savedata1 = {
        N_Log_id: n_log_id == 'undefined' ? '' : n_log_id,
        Location_id: scanedPole.locationId,
        Remarks: this.remark,
        Reason: 'Visted And Updated',
        CompanyId: this.companyId,
        SiteId: this.siteId,
        UserID: this.userID,
        Location_Name: scanedPole.locationName,
        TotalPoll: String(total),
        VisitedPoll: String(visited.length + 1),
        LocationType: end ? "0" : "1",
        Latitude: String(this.latitude),
        Longitude: String(this.longitude),
        UserName: this.userName,
        DeviceId: '',
        Status: status,
        Start: start,
        End: end,
        LogName: String(visited.length + 1) + 'visited location',
        Photofile: this.imageUrl,
      }
      const loading = await this.common.loading();
      loading.present();
      this.api.post('Loaction/RegisterUserLoc', savedata1).subscribe(async (resp: any) => {
        console.log("resp", resp);
        console.log("resp status", resp.status);
        if (resp.status) {
          localStorage.setItem('last_location_id', savedata1.Location_id);
          //  await this.getUpdatedLocations();
          //  console.log("this.pols", this.pols)
          //  if(this.pols.userInf[0].totalPoll == this.pols.userInf[0].visitedPoll) {
          //   console.log("stop now");
          //   console.log("Stop condition hitted");
          //   localStorage.removeItem('n_log_id');
          // //this.stopTracking(n_log_id);
          //  }
          console.log("scanedPole.total_poll - 1", scanedPole.totalPoll)
          console.log("scanedPole.visitedPoll", scanedPole.visitedPoll + 1)
          console.log("end value", end);
          console.log("start value", start);
          if (Number(scanedPole.totalPoll) == scanedPole.visitedPoll + 1) {
            console.log("Stop condition hitted");
            localStorage.removeItem('n_log_id');
            this.stopTracking(n_log_id, scanedPole);
          } else {
            localStorage.setItem('n_log_id', resp.id);
          }
          this.common.notification('Location visit updated success fully');
          const task = this.pols_storage.find((t: any) => t.locationId === scanedPole.locationId);
          if (task) {
            task.is_visited = true;
            task.visitedDateTime = new Date().getDate();
          }
          await this.pols_storage.map((element: any) => {
            element.VisitedPoll += 1;
          });
          await this.storage.updateCurrentLog(this.pols_storage);
          const alert = await this.alert.create({
            header: 'Location visit updated',
            message: 'Location visit updated successfully',
            buttons: ['Ok']
          });
          alert.present();
          loading.dismiss();
        } else if (resp?.id) {
          localStorage.setItem('n_log_id', resp.id);
          const alert = await this.alert.create({
            header: 'Success',
            message: resp.message,
            buttons: ['OK'],
          });
          await alert.present();
        }

        loading.dismiss();
        this.common.notification(resp.message)
        this.navCtrl.navigateForward('details');
      });
      loading.dismiss();
    } catch (error) {
      console.log(error);

    }

  }


  // async takeAndUploadPhoto() {
  //   try {
  //     const photo = await this.photoService.takePhoto();
  //     this.photoUrl = await this.photoService.uploadPhoto(photo);
  //   } catch (error) {
  //     console.error('Error uploading photo:', error);
  //   }
  // }

  async stopTracking(n_log_id: any, last_location: any) {
    const loading = await this.common.loading();
    loading.present();

    const data = {
      CompanyId: this.companyId,
      Location_id: last_location.location_id,
      Location_Name: last_location.locationName,
      Latitude: String(this.latitude),
      Longitude: String(this.longitude),
      N_Log_id: n_log_id,
      SiteId: this.siteId,
      Start: false,
      Status: false,
      UserID: this.userID,
      UserName: this.userName,
      end: true
    }
    this.api.post('Loaction/RegisterUserLoc', data).subscribe(async (resp: any) => {
      loading.dismiss();

      if (resp.status) {
        this.common.notification('Location visit tracking ended successfully');
        localStorage.setItem('Is_Tracker_On', 'stop');
        let id = Number(localStorage.getItem('openedtrackerId'));
        this.notificationService.clearNotification(id);
        // await this.storage.updateCurrentLog(this.pols_storage);
        const alerts = await this.alert.create({
          header: 'Stopping Log',
          message: 'Stopping log   successfully',
          buttons: ['Ok']
        }); alerts.present();
        this.navCtrl.navigateForward('dashboard');
      }
      else {
        this.common.notification('Error while  stopping the service ');

      }
      loading.dismiss();

    });
  }


}
