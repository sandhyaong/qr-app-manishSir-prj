import { Component, OnInit } from '@angular/core';
import { LocationService } from '../shared/services/location-service';
import { FormBuilder, Validators } from '@angular/forms';
import { ApiService } from '../shared/services/api.service';
import { CommonService } from '../shared/services/common.service';
import { ImageUploadService } from '../shared/services/upload.service';
import { Camera, CameraDirection, CameraResultType, CameraSource } from "@capacitor/camera";
import { ActionSheetController } from '@ionic/angular';

@Component({
  selector: 'app-location',
  templateUrl: './location.page.html',
  styleUrls: ['./location.page.scss'],
})
export class LocationPage implements OnInit {
  showForm: boolean = true; // Toggle between form and list
  location = { name: '', latitude: null, longitude: null };
  locations: { name: string, latitude: number, longitude: number }[] = [];
  locationForm = this.fb.group({
    id:[null],
    locationName: ["", [Validators.required,]],
    longitude: ["0.0", [Validators.required]],
    latitude: ["0.0", [Validators.required]],
  });
  locationsList: { id:any, locationName: string, latitude: string, longitude: string,barcodeUrl:string,PhotoUrl:string }[] = [];
  userID: any | null;
  companyId: any;
  siteId: any;
  isImageVisible: any;
  photo: any = null;
  imageUrl: string = '';
  disablebutton: boolean = false;

  constructor(
     private fb: FormBuilder,
     private locationService:LocationService,
     private api:ApiService,
     private common:CommonService,
     private actSheet: ActionSheetController,
     private imageUploadService: ImageUploadService,


  ) {}
  ngOnInit(): void {
    this.companyId = localStorage.getItem('companyId');
    this.siteId = localStorage.getItem('siteId');


     
this.userID = localStorage.getItem('userID');
this.companyId = Number(localStorage.getItem('companyId'));
this.siteId = Number(localStorage.getItem('siteId'));
this.getlocations()

  }

  async getlocations(){
    const loading = await this.common.loading();
    loading.present();
    this.api.post('Loaction/Loc_details',{ CompanyId:this.companyId.toString(),SiteId:this.siteId.toString()}).subscribe((resp:any)=>{
      if(resp.status){
          this.common.notification('location list fetched successfully');
          this.locationsList = resp.userInf;
          loading.dismiss();
      }else{
        loading.dismiss();
      }
    });

  }
  async addLocation() {

    if (this.locationForm.valid && this.imageUrl !='' ) {
      const locations={ 
        name: this.locationForm.value.locationName, 
        latitude: this.locationForm.value.latitude, 
        longitude: this.locationForm.value.longitude ,
        location_id: this.locationForm.value.id,
        UserID: this.userID,
        CompanyId: this.companyId.toString(),
        SiteId: this.siteId.toString(),
        location_Name:this.locationForm.value.locationName ,
        Status: true,
        PhotoUrl: this.imageUrl 
      };
     

      const loading = await this.common.loading();
      loading.present();

     // this.locationsList.push(locations1);
      this.api.post('Loaction/RegiserLoc',locations).subscribe((resp:any)=>{
        if(resp.status){
            this.common.notification('location saved successfully');
            this.getlocations()
            loading.dismiss();

        }else{
                loading.dismiss();

        }
      });
     
      this.showForm = false; // Switch to the list view after adding
    }
    else{
      this.common.notification('Enter Valid Details and upload proper image',true)
    }
  }

  async getLattAndLong(){
      const position = await this.locationService.getCurrentPosition();
        if (position) {
          this.locationForm.patchValue({
            latitude : String(position.coords.latitude),
            longitude : String(position.coords.longitude)
          })
          console.log("Position :", position.coords)
        } else {
        // this.errorDescription = 'Unable to get location.';
        console.log('Unable to get location.');
        }

  }

  editLocation(input:any){
    this.imageUrl=input.PhotoUrl|| 'filedto load image';
    this.disablebutton=true;
    this.locationForm.patchValue({
      latitude : String(input.latitude),
      longitude : String(input.longitude),
      locationName: input.locationName,
      id:input.locationId

    });
    this.showForm=true;
  }
  deleteLocation(input:any){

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
          source: CameraSource.Camera,
          // direction: CameraDirection.Front // Opens the front camera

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

  private base64ToBlob(base64Data: string, contentType: string): Blob {
    const byteCharacters = atob(base64Data);
    const byteNumbers = new Array(byteCharacters.length);

    for (let i = 0; i < byteCharacters.length; i++) {
      byteNumbers[i] = byteCharacters.charCodeAt(i);
    }

    const byteArray = new Uint8Array(byteNumbers);
    return new Blob([byteArray], { type: contentType });
  }


  clearForm(){
    this.locationForm.reset();
    this.imageUrl='';
    this.disablebutton=false;


  }




}
