import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ViewMap2PageRoutingModule } from './view-map2-routing.module';

import { ViewMap2Page } from './view-map2.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ViewMap2PageRoutingModule
  ],
  declarations: [ViewMap2Page]
})
export class ViewMap2PageModule {}
