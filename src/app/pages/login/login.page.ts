import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { NavController, Platform } from '@ionic/angular';
//import { GoogleAuth } from '@codetrix-studio/capacitor-google-auth';
//import { FacebookLogin, FacebookLoginResponse } from '@capacitor-community/facebook-login';
import { ApiService } from 'src/app/shared/services/api.service';
import { CommonService } from 'src/app/shared/services/common.service';
import { environment } from 'src/environments/environment';
import { of, delay } from 'rxjs';
import { Router } from "@angular/router";

const FACEBOOK_PERMISSIONS = ["email"];

@Component({
  selector: "app-login",
  templateUrl: "./login.page.html",
  styleUrls: ["./login.page.scss"],
})
export class LoginPage implements OnInit {
close() {
throw new Error('Method not implemented.');
}
  showMobile = true;
  showPwd = false;
  showOtp = false;
  isSignup = false;
  isEulaAccepted: boolean = false;
  buttonType = "login";
  notification = "true";
  loginForm = this.fb.group({
    mobile: [
      "",
      [Validators.required, Validators.maxLength(10), Validators.minLength(10)],
    ],
    password: ["", [Validators.required]],
    otp: [""],
    otp1: [null],
    otp2: [null],
    otp3: [null],
    otp4: [null],
  });
  socialResponse: any;
  smsHash: any;
  constructor(
    private platform: Platform,
    private api: ApiService,
    private common: CommonService,
    private fb: FormBuilder,
    private navCtrl: NavController,
    private readonly router: Router
  ) {
    }

  ngOnInit() {
    if (this.common.isAuthenticated()) {
      this.navCtrl.navigateRoot("/languagemaster");
    }
    this.notification = String(localStorage.getItem("Notifications"));
  }

  ionViewWillEnter() {}

  async initNotification() {


 
  }


  async checkMobile() {
    if (this.loginForm.controls.mobile.valid) {
      this.isSignup = false;
      const loading = await this.common.loading();
      loading.present();
      this.api
        .post(`users/check/mobile?smshash=${this.smsHash}`, {
          mobile: this.loginForm.getRawValue().mobile,
        })
        .subscribe(
          (resp) => {
            loading.dismiss();
            if (resp.status) {
              this.showMobile = false;
              this.showPwd = true;
            } else {
              if (resp.showOtp) {
                this.isSignup = true;
                if (this.isEulaAccepted) {
                  this.isSignup = false;
                  this.common.notification(resp.message);
                  this.showMobile = false;
                  this.showOtp = true;

                  // SMS read
                  // this.readOTP();
                }
              }
            }
          },
          (err) => {
            loading.dismiss();
          }
        );
    } else {
      this.common.notification(
        this.common.errorMsg(this.loginForm.controls),
        true
      );
    }
  }



  async verifyOtp() {
    const control = this.loginForm.controls;
    const formData = this.loginForm.getRawValue();
    if (
      control.otp1.valid &&
      control.otp2.valid &&
      control.otp3.valid &&
      control.otp4.valid
    ) {
      const loading = await this.common.loading();
      loading.present();
      this.loginForm.patchValue({
        otp: `${formData.otp1}${formData.otp2}${formData.otp3}${formData.otp4}`,
      });
      const upFormData = this.loginForm.getRawValue();
      const data = {
        mobile: upFormData.mobile,
        otp: upFormData.otp,
        otp_type: "signup",
      };
      this.api.post("users/validate/otp", data).subscribe(
        (resp) => {
          loading.dismiss();
          if (resp.status) {
            this.common.notification(resp.message);
            this.loginForm.patchValue({
              otp1: null,
              otp2: null,
              otp3: null,
              otp4: null,
            });
            this.showOtp = false;
            this.showPwd = true;
            this.buttonType = "signup";
          }
        },
        (err) => {
          loading.dismiss();
        }
      );
    } else {
      this.common.notification("Not a valid OTP");
    }
  }

  async signUp() {
    const loading = await this.common.loading();
    loading.present();
    const formData = this.loginForm.getRawValue();
    this.loginForm.patchValue({
      password: `${formData.otp1}${formData.otp2}${formData.otp3}${formData.otp4}`,
    });
    const upFormData = this.loginForm.getRawValue();
    const payload = {
      mobile: upFormData.mobile,
      password: upFormData.password,
      email: this.socialResponse?.email || "",
      firstname: this.socialResponse?.firstname || "",
      lastname: this.socialResponse?.lastname || "",
      profile_pic: this.socialResponse?.profile_pic || "",
    };
    this.api.post("users/register", payload).subscribe(
      (resp) => {
        loading.dismiss();
        if (resp.status) {
          this.common.notification(resp.message);
          this.login();
        } else {
          this.common.notification(resp.message);
          this.common.notification(
            "Unable Register This user.. Please Contact Admin"
          );
          this.navCtrl.navigateBack("/login");
        }
      },
      (err) => {
        loading.dismiss();
      }
    );
  }

  async login() {
    const loading = await this.common.loading();
    loading.present();
    const formData = this.loginForm.getRawValue();
    this.loginForm.patchValue({
      password: `${formData.otp1}${formData.otp2}${formData.otp3}${formData.otp4}`,
    });
    const upFormData = this.loginForm.getRawValue();
    const payload = {
      mobile: upFormData.mobile,
      password: upFormData.password,
      ...this.socialResponse,
    };
    this.api.post("users/login", payload).subscribe(
      (resp) => {
        loading.dismiss();
        if (resp.status && resp.status <= 400) {
          this.common.setLocalData("mobile", upFormData.mobile);
          this.loginSuccess(resp);
        } else {
          this.common.notification(resp.error.message);
        }
      },
      (err) => {
        console.log(err);
        loading.dismiss();
      }
    );
  }


  backTo(type: string) {
    if (type === "otp") {
      this.showOtp = false;
      this.showMobile = true;
    } else {
      this.showPwd = false;
      this.showMobile = true;
    }
  }

  async checkSocialLogin(data: any) {
    const loader = await this.common.loading();
    loader.present();
    this.api.post("users/social/login", { email: data.email }).subscribe(
      (resp) => {
        loader.dismiss();
        if (resp.status) {
          this.common.setLocalData("mobile", Number(resp.mobile));
          this.loginSuccess(resp);
        } else {
          this.socialResponse = data;
        }
      },
      (err) => {
        loader.dismiss();
        console.log(err);
      }
    );
  }

  loginSuccess(resp: any) {
    this.common.notification(resp.message);
    this.common.setLocalData(environment.AUTH_NAME, resp.token);

    if (this.platform.is("capacitor")) {
      this.initNotification()
        .then(() => {
          this.navCtrl.navigateRoot("/languagemaster");
        })
        .catch((error) => {
          // Handle error if initNotification fails
          console.error("initNotification failed", error);
          // You can still navigate to languagemaster even if initNotification fails,
          // depending on your use case
          this.navCtrl.navigateRoot("/languagemaster");
        });
    } else {
      // If not on 'capacitor' platform, navigate to languagemaster directly
      this.navCtrl.navigateRoot("/languagemaster");
    }
  }

  gotoNextField(e: any, nextElement?: any, prevElement?: any) {
    if (e.keyCode === 8 && prevElement !== undefined) {
      prevElement.setFocus();
    }
    if (e.keyCode >= 48 && e.keyCode <= 57 && nextElement !== undefined) {
      nextElement.setFocus();
    }
  }

  forgot() {
    this.navCtrl.navigateForward("/forgot");
  }
  gobacktohome() {
    this.navCtrl.navigateForward("/languagemaster");
  }

  handleRefresh(event: any) {
    setTimeout(() => {
      // Any calls to load data go here
      this.ngOnInit();
      event.target.complete();
    }, 5000);
  }

  acceptEULA() {
    if (this.isEulaAccepted) {
      this.isSignup = false;
      //this.common.notification(resp.message);
      this.showMobile = false;
      this.showOtp = true;

      // SMS read
      // this.readOTP();
      this.isSignup = false;
      console.log("EULA accepted!");
    } else {
      this.common.notification("Please accept the terms and conditions");
      console.log("Please accept the terms and conditions.");
    }
  }

  goBack(){
    this.navCtrl.navigateRoot('/home');
  }
}
