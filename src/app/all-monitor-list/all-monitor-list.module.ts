import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { AllMonitorListPageRoutingModule } from './all-monitor-list-routing.module';

import { AllMonitorListPage } from './all-monitor-list.page';
import { PercentageBarComponent } from '../percentage-bar/percentage-bar.component';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    AllMonitorListPageRoutingModule
  ],
  declarations: [AllMonitorListPage,]
})
export class AllMonitorListPageModule {}
