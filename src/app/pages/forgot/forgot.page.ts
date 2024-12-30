import { Component, OnInit } from '@angular/core';
import { NavController } from '@ionic/angular';
import { ApiService } from 'src/app/shared/services/api.service';
import { CommonService } from 'src/app/shared/services/common.service';

@Component({
  selector: 'app-forgot',
  templateUrl: './forgot.page.html',
  styleUrls: ['./forgot.page.scss'],
})
export class ForgotPage implements OnInit {
  mobile: any;
  showMobile = true;
  showOtp = false;
  otp = {
    otp1: null,
    otp2: null,
    otp3: null,
    otp4: null
  };
  smsHash: any;
  constructor(private common: CommonService, private api: ApiService, private navCtrl: NavController) {
  }

  ngOnInit() {
  }

  async submit() {
    if (this.mobile && this.mobile.length === 10) {
      const loading = await this.common.loading();
      loading.present();
      this.api.post(`users/forgot/password?smshash=${this.smsHash}`, { mobile: this.mobile }).subscribe(resp => {
        loading.dismiss();
        if (resp.status) {
          this.showOtp = true;
          // SMS read
          this.readOTP();
          this.common.notification(resp.message);
        } else {
          this.common.notification(resp.message, true);
        }
      }, err => {
        console.log(err);
        loading.dismiss();
      });
    } else {
      this.common.notification(`${!this.mobile ? 'Mobile Number Required' : 'Enter a valid mobile number'}`);
    }
  }

  readOTP() {
    
     }

  gotoNextField(e: any, nextElement?: any, prevElement?: any) {
    if (e.keyCode === 8 && prevElement !== undefined) {
      prevElement.setFocus();
    }
    if (e.keyCode >= 48 && e.keyCode <= 57 && nextElement !== undefined) {
      nextElement.setFocus();
    }
  }

  async verifyOtp() {
    if (this.otp.otp1 !== null && this.otp.otp2 !== null && this.otp.otp3 !== null && this.otp.otp4 !== null) {
      const loading = await this.common.loading();
      loading.present();
      const data = {
        mobile: this.mobile,
        otp: `${this.otp.otp1}${this.otp.otp2}${this.otp.otp3}${this.otp.otp4}`,
        otp_type: 'forgot'
      };
      this.api.post('users/validate/otp', data).subscribe(resp => {
        loading.dismiss();
        if (resp.status) {
          this.common.notification(resp.message);
          this.otp = {
            otp1: null,
            otp2: null,
            otp3: null,
            otp4: null
          };
          this.api.post('users/new/password', { mobile: this.mobile }).subscribe(resp => {
            if (resp.status) {
              this.common.notification(resp.message);
              this.navCtrl.navigateRoot('/sign-in');
            }
          }, err => {
            console.log(err);
            loading.dismiss();
          })
        } else {
          this.common.notification(resp.message, true);
          loading.dismiss();
        }
      }, err => {
        console.log(err);
        loading.dismiss();
      });
    } else {
      this.common.notification('Enter a valid OTP');
    }
  }

  goBack(){
    this.navCtrl.navigateRoot('/sign-in');
  }

  handleRefresh(event:any) {
    setTimeout(() => {
      // Any calls to load data go here
      this.ngOnInit();
      event.target.complete();
    }, 5000);

  }


}
