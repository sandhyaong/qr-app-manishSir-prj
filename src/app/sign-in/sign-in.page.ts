import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { NavController, Platform, AlertController } from '@ionic/angular';
import { LocationService } from 'src/app/shared/services/location-service';
import { Network } from '@capacitor/network';
import { HttpClient } from '@angular/common/http';
import { ApiService } from 'src/app/shared/services/api.service';
import { CommonService } from 'src/app/shared/services/common.service';
import { environment } from 'src/environments/environment';
import { Router } from "@angular/router";
import { Geolocation } from '@capacitor/geolocation';
import { AndroidSettings, IOSSettings, NativeSettings } from 'capacitor-native-settings';

@Component({
  selector: 'app-sign-in',
  templateUrl: './sign-in.page.html',
  styleUrls: ['./sign-in.page.scss'],
})
export class SignInPage implements OnInit {

  showMobile = true;
  showPwd = false;
  showOtp = false;
  isSignup = false;
  isEulaAccepted: boolean = false;
  buttonType = "login";
  notification = "true";
  loginForm = this.fb.group({
    Email: ["", [Validators.required,]],
    password: ["", [Validators.required]],

  });
  network: any;
  passwordType: string = 'password';
  passwordIcon: string = 'eye-off';
  socialResponse: any;
  smsHash: any;
  location: any;
  internet: boolean = false;
  viewPassword = false;
  constructor(
    private platform: Platform,
    private api: ApiService,
    private common: CommonService,
    private fb: FormBuilder,
    private navCtrl: NavController,
    private readonly router: Router,
    private locationService: LocationService,
    // private networkService: NetworkService,
    private alertController: AlertController,
    private http: HttpClient

  ) {
  }
  ngOnInit() {
    this.checkInternetAndProceed();
    if (this.common.isAuthenticated()) {
      this.navCtrl.navigateRoot('/dashboard');
    }

  }

  async checkInternetAndProceed() {
    await this.platform.ready();

    // Step 1: Check network connection status
    const status = await Network.getStatus();
    console.log("Network status:", status);

    if (!status.connected) {
      await this.showAlert('No Internet Connection', 'Please check your internet settings.');
      return;
    }
    if (status.connectionType == 'wifi' || status.connectionType == 'cellular')
      this.network = status.connected;
    return status.connected


  }

  async showAlert(header: string, message: string) {
    const alert = await this.alertController.create({
      header,
      message,
      buttons: ['OK'],
    });

    await alert.present();
  }



  togglePasswordVisibility() {
    if (this.passwordType === 'password') {
      this.passwordType = 'text';
      this.passwordIcon = 'eye';
    } else {
      this.passwordType = 'password';
      this.passwordIcon = 'eye-off';
    }
  }






  forgot() {
    this.navCtrl.navigateForward("/forgot");
  }
  gobacktohome() {
    //this.navCtrl.navigateForward("/languagemaster");
  }

  handleRefresh(event: any) {
    setTimeout(() => {
      // Any calls to load data go here
      this.ngOnInit();
      event.target.complete();
    }, 5000);
  }



  goBack() {
    this.navCtrl.navigateRoot('/dashboard');
  }

  async login() {
    try {
      const loading = await this.common.loading();

      await this.platform.ready();
      if (this.network) {
        const permissionStatus = await Geolocation.checkPermissions();
        if (permissionStatus?.location != 'granted' || true) {
          const requestStatus = await Geolocation.requestPermissions();
          if (
            requestStatus.location != 'granted'
          ) {
            this.location = true;
            // go to location settings
            await this.openSettings(true);
            return;
          }
        }


        if (this.loginForm.valid) {
          const data = {
            // userName: "Cairovision@co.in",
            // password: "p$123"

            userName: this.loginForm.value.Email,
            password: this.loginForm.value.password

          }
          loading.present();
          this.api.post("User/UserAuthentication", data).subscribe((resp: any) => {
            loading.dismiss();

            if (resp.status) {
              console.log(resp);
              this.common.setLocalData(environment.AUTH_NAME, resp.userInf[0].deviceToken);
              this.common.setLocalData('userID', Number(resp.userInf[0].userID));
              this.common.setLocalData('roleID', Number(resp.userInf[0].roleID));
              this.common.setLocalData('companyId', Number(resp.userInf[0].companyId));
              this.common.setLocalData('siteId', Number(resp.userInf[0].siteId));
              this.common.setLocalData('userName', resp.userInf[0].userName);
              this.common.notification('Login Succes');
              console.log('userInfo', resp.userInf[0]);

              this.navCtrl.navigateForward("/dashboard");

            } else {
              this.common.notification('Please check  the username and password  and try again', true);
            }
          });
        }



        // } else {
        //   this.common.notification('Please Check internet connection', true);
        // }
      } else {
        this.checkInternetAndProceed();
      }

    } catch (e: any) {
      if (e?.message == 'Location services are not enabled') {
        await this.openSettings();
      }
      console.log(e);
    }
  }


  openSettings(app = false) {
    console.log('open settings...');
    return NativeSettings.open({
      optionAndroid: app ? AndroidSettings.ApplicationDetails : AndroidSettings.Location,
      optionIOS: app ? IOSSettings.App : IOSSettings.LocationServices
    });
  }


}


