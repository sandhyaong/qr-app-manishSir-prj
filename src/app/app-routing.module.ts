import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';
import { AuthGuard } from './shared/guards/auth.guard';

const routes: Routes = [

  { path: "", redirectTo: "sign-in", pathMatch: "full" },
  {
    path: "login",
    loadChildren: () =>
      import("./pages/login/login.module").then((m) => m.LoginPageModule),
    data: { showFooter: false }
  },

  {
    path: "forgot",
    loadChildren: () =>
      import("./pages/forgot/forgot.module").then((m) => m.ForgotPageModule),
    data: { showFooter: false }

  },

  {
    path: "menu",
    loadChildren: () =>
      import("../app/menu/menu.module").then((m) => m.MenuPageModule),
    data: { showFooter: false }

  },

  {
    path: "change-pwd",
    loadChildren: () =>
      import("./pages/change-pwd/change-pwd.module").then(
        (m) => m.ChangePwdPageModule
      ),
      data: { showFooter: false }

 
  },
  {
    path: "choose-language",
    loadChildren: () =>
      import("./pages/choose-language/choose-language.module").then(
        (m) => m.ChooseLanguagePageModule
      ),
      data: { showFooter: false }
  },
  {
    path: "notifications",
    loadChildren: () =>
      import("./pages/notifications/notifications.module").then(
        (m) => m.NotificationsPageModule
      ),
      data: { showFooter: true }

  },
  {
    path: 'sign-in',
    loadChildren: () => import('./sign-in/sign-in.module').then( m => m.SignInPageModule),
    data: { showFooter: false }

  },
  {
    path: 'dashboard',
    loadChildren: () => import('./dashboard/dashboard.module').then( m => m.DashboardPageModule),
    data: { showFooter: true }

  },
  {
    path: 'all-monitor-list',
    loadChildren: () => import('./all-monitor-list/all-monitor-list.module').then( m => m.AllMonitorListPageModule)
    ,data: { showFooter: true }
  },
  {
    path: 'menu1',
    loadChildren: () => import('./menu/menu.module').then( m => m.MenuPageModule)
    ,data: { showFooter: true }
  },
  {
    path: 'details',
    loadChildren: () => import('./details/details.module').then( m => m.DetailsPageModule)
    ,data: { showFooter: true }
  },
  {
    path: 'incident-list',
    loadChildren: () => import('./incident-list/incident-list.module').then( m => m.IncidentListPageModule)
    ,data: { showFooter: true }
  },
  {
    path: 'alert-list',
    loadChildren: () => import('./alert-list/alert-list.module').then( m => m.AlertListPageModule)
    ,data: { showFooter: true }
  },
  {
    path: 'view-map',
    loadChildren: () => import('./view-map/view-map.module').then( m => m.ViewMapPageModule)
    ,data: { showFooter: true }
  },
  {
    path: 'verification',
    loadChildren: () => import('./verification/verification.module').then( m => m.VerificationPageModule)
    ,data: { showFooter: true }
  },
  {
    path: 'profile',
    loadChildren: () => import('./profile/profile.module').then( m => m.ProfilePageModule)
  
  },

  {
    path: 'location',
    loadChildren: () => import('./location/location.module').then( m => m.LocationPageModule)
  },  {
    path: 'details2',
    loadChildren: () => import('./details2/details2.module').then( m => m.Details2PageModule)
  },
  {
    path: 'view-map2',
    loadChildren: () => import('./view-map2/view-map2.module').then( m => m.ViewMap2PageModule)
  },


];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules, initialNavigation: 'enabledBlocking' })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }
