import { Injectable } from '@angular/core';
import { Router, UrlTree } from '@angular/router';
import { NavController } from '@ionic/angular';

@Injectable({
  providedIn: 'root'
})
export class CustomNavService {
  data: any = {};
  constructor(private router:Router,private navCtrl:NavController) { 
  
  }
  navigateByUrl(url: string, data: any = '') {
    this.data = data;
    this.router.navigateByUrl('/' + url);
  }

  navigateBack(url: string, data: any = '') {
    this.data = data;
    this.navCtrl.navigateBack('/' + url);
  }

  navigateForward(url: string, data: any = '') {
    this.data = data;
    this.navCtrl.navigateForward('/' + url);
  }

  navigateRoot(url: string | any[] | UrlTree, data: any = ''){
    this.data = data
    this.navCtrl.navigateRoot(url);
  }
}
