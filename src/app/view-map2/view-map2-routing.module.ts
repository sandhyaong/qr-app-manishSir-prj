import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ViewMap2Page } from './view-map2.page';

const routes: Routes = [
  {
    path: '',
    component: ViewMap2Page
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ViewMap2PageRoutingModule {}
