import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AlertController, NavController } from '@ionic/angular';
import { CommonService } from '../shared/services/common.service';
import { ApiService } from '../shared/services/api.service';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.page.html',
  styleUrls: ['./profile.page.scss'],
})
export class ProfilePage implements OnInit {
  profileForm!: FormGroup;
  profilePicture: any;
  passwordFieldType: string = 'password';
  constructor(private fb: FormBuilder,private alertController:AlertController ,private navctrl:NavController,
    private common:CommonService
    ,private api :ApiService
  ) {}

  async ngOnInit() {
    // Initialize the profile form
    this.profileForm = this.fb.group({
      name: ['', Validators.required],
      phone: ['', Validators.required],
      plant_name: [''],
      guard_id: [''],
      email: ['', [Validators.required, Validators.email]],
    });

    const userId = this.common.getLocalData('userID');
    const companyId = this.common.getLocalData('companyId');
    const siteId = this.common.getLocalData('siteId');
    const loading = await this.common.loading();
    loading.present();
    const userInfoResp = await this.api.get(`User/GetUserInfo?userId=${userId}&CompanyId=${companyId}&SiteId=${siteId}`).toPromise();
    if (userInfoResp.status) {
      this.common.setAuthData(userInfoResp.userInf[0]);
      this.profilePicture= userInfoResp.userInf[0].photoPath;
      this.profileForm.patchValue({
        name:userInfoResp.userInf[0].userName,
        phone:userInfoResp.userInf[0].mobile_No,
        email:userInfoResp.userInf[0].email_No,
        guard_id:userInfoResp.userInf[0].gaurdID,
      });
      loading.dismiss();
    }


    // Example: Set the profile picture URL here
    // this.profilePicture = 'assets/img/profile-picture.png';

    // If there's no profile picture, set it to null or an empty string
    this.profilePicture = ''; // or null
  }



  onSubmit() {
    if (this.profileForm.valid) {
      this.navctrl.navigateBack;
     // console.log('Profile saved', this.profileForm.value);
      // Save profile logic here
    }
  }
 async updateProfile(){
    const alert = await this.alertController.create({
      header: 'Success',
      message: 'Profile Updated Succesfully',
      buttons: [
       
        {
          text: 'Ok',
          handler: () => {
            this.navctrl.navigateForward('dashboard');
           
          },
        },
      ],
    });
    
    await alert.present();
  }
}
