import { Component, OnDestroy, OnInit } from '@angular/core';
import { AlertController, NavController, Platform } from '@ionic/angular';
import { App } from '@capacitor/app';
import { Subscription } from 'rxjs';
import { CommonService } from '../shared/services/common.service';
import { ApiService } from '../shared/services/api.service';
import { environment } from '../../../src/environments/environment';
import { ApiService as apiservices2 } from '../../../src/app/pages/services/api.service';


@Component({
  selector: 'app-menu',
  templateUrl: './menu.page.html',
  styleUrls: ['./menu.page.scss'],
})
export class MenuPage implements OnInit, OnDestroy {
  authInfo: any;
  subscribe: Subscription | undefined;
  appInfo: any;
  profilephoto: any;
  UserName: any;
  phoneNumber: any;
  roleId : number = 1;

  constructor(    private apiService: apiservices2,
    private navCtrl: NavController, private common: CommonService, private platform: Platform, private api: ApiService, private alert: AlertController) { }

  async ngOnInit() {
    this.subscribe = this.common.getAuthData().subscribe(resp => {
      this.authInfo = resp;
    });
    if (this.platform.is('capacitor')) {
      this.appInfo = await App.getInfo();
      console.log(this.appInfo);
    }
const islogin=this.CheckLogin();
      if(islogin){
        //this.profileDetails();
      }

      this.roleId = this.common.getLocalData('roleID');
      this.UserName=this.common.getLocalData('userName');
  }

  dismiss() {
    this.navCtrl.navigateRoot('/dashboard');
  } 

  navigateTo(page: string) {
     this.navCtrl.navigateForward(`/${page}`);
    //this.router.navigate([`/${page}`]);
  }

  async logoutConfirm() {
    const alert = await this.alert.create({
      header: 'Are you sure want to logout all devices?',
      buttons: [
        {
          text: 'Cancel',
          role: 'cancel'
        },
        {
          text: 'Confirm',
          role: 'confirm',
          handler: () => {
            this.logout(true);
          }
        }
      ]
    });
    alert.present();
  }
  subscribe11(){
    this.navCtrl.navigateRoot('/subscribe-fcm-topic');
  }

  logout(type?: boolean) {
   
        this.common.removeLocalData();
        this.navCtrl.navigateRoot('/sign-in');
      
   
  }


  ngOnDestroy(): void {
    this.subscribe?.unsubscribe();
  }

  CheckLogin(){
    let report=false;
    const tokenData = this.common.getLocalData(environment.AUTH_NAME);
    if (typeof tokenData === 'string' && tokenData !== '') {
  report=true;
  return report;
    }
  
  return report;
  }
  async  profileDetails(){
    try {
      const response: any = await this.api
        .getmethod2('post/getUserProfiledetails')
        .toPromise();
      console.log("Profile Details response:", response.data);

      if (response.status) {
        let dobValue = ''; // Default value for DOB
  
        this.profilephoto=response.data.profile_pic;
        this.UserName=response.data.firstname;
       this.phoneNumber=response.data.mobile;

 ;
        
      } else {
        console.log("Error while fetching the profile data");
      }
      
    } catch (error) {
      console.error("Error:", error);
    }
  }

  async RemoveAccount(){

    const alert = await this.alert.create({
      header: 'Are you sure   Delete this Account..?',
      buttons: [
        {
          text: 'Cancel',
          role: 'cancel'
        },
        {
          text: 'Confirm',
          role: 'confirm',
          handler: () => {
            this.DeleteAccount();
            
          }
        }
      ]
    });
    alert.present();

  }

 async DeleteAccount() {
    this.apiService
      .getmethod1(`post/delete_account/`, "")
      .subscribe((resp) => {
        if (resp.status) {
          this.common.notification('Account Deleted Successfully');
          this.logout(true);

        }
      });

  
}


}
