import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, RouterStateSnapshot, Router, ActivatedRoute } from '@angular/router';
import { environment } from 'src/environments/environment';
import { NavController } from '@ionic/angular';
import { CommonService } from '../services/common.service';



@Injectable({
    providedIn: 'root'
})
export class RoleGuard implements CanActivate {

    constructor(private navCtrl: NavController, private common: CommonService, private activatedRoute: ActivatedRoute) {
    }

    public async canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Promise<boolean> {
        const authInfo = this.common.getLocalData(environment.AUTH_NAME);
        const authenticated = Object.keys(authInfo).length > 0;
        if (!authenticated) {
            this.navCtrl.navigateRoot('/login');
        }
        return authenticated;
    }
}
