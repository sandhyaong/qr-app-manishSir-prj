import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { NavController, Platform } from '@ionic/angular';
import { ApiService } from 'src/app/shared/services/api.service';
import { CommonService } from 'src/app/shared/services/common.service';

@Component({
  selector: 'app-change-pwd',
  templateUrl: './change-pwd.page.html',
  styleUrls: ['./change-pwd.page.scss'],
})
export class ChangePwdPage implements OnInit {
  pwdForm = this.fb.group({
    old_password: ['', [Validators.required, ]],
    new_password: ['', [Validators.required,]],
    confirm_password: ['', [Validators.required, ]]
  })
  constructor(private platform : Platform, private fb: FormBuilder, private api: ApiService, private common: CommonService, private navCtrl: NavController) 
  {
    this.platform.backButton.subscribeWithPriority(10, () => {
      console.log('Handler was called!');
      this.navCtrl.navigateRoot('/menu');
    });
   }

  ngOnInit() {
  }

  async changePwd() {
    if (this.pwdForm.valid) {
      const loader = await this.common.loading();
      loader.present();
      // this.api.put('users/change/password', this.pwdForm.getRawValue()).subscribe(resp => {
      //   loader.dismiss();
      //   if (resp.status) {
        const passwords = this.pwdForm.getRawValue(); 

        if(passwords.new_password === passwords.confirm_password){
           this.common.notification("password changed successfully.");
           this.navCtrl.navigateRoot('/sign-in');
        }else{
          loader.dismiss();
          this.common.notification("The new password and confirm password must match.");
        }
      //     this.common.removeLocalData();
      //   }
      // }, err => {
      //   loader.dismiss();
      // })
    } else {
      this.common.notification(this.common.errorMsg(this.pwdForm.controls));
    }
  }

  // lengthCheck(e: any) {
  //   if (e.target.value.length >= 4 || !(e.keyCode > 48 && e.keyCode < 57)) {
  //     return e.keyCode === 8;
  //   }
  // }

  handleRefresh(event:any) {
    setTimeout(() => {
      // Any calls to load data go here
      this.ngOnInit();
      event.target.complete();
    }, 5000);

  }
  goBack(){
    this.navCtrl.navigateRoot('/menu');

  }

}
