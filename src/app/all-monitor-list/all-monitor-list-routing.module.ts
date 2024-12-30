import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { AllMonitorListPage } from './all-monitor-list.page';

const routes: Routes = [
  {
    path: '',
    component: AllMonitorListPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AllMonitorListPageRoutingModule {}
