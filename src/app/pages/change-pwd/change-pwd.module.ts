import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ChangePwdPageRoutingModule } from './change-pwd-routing.module';

import { ChangePwdPage } from './change-pwd.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    IonicModule,
    ChangePwdPageRoutingModule
  ],
  declarations: [ChangePwdPage]
})
export class ChangePwdPageModule { }
