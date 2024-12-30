import { Injectable } from '@angular/core';
import { AlertController, LoadingController, MenuController, ToastController } from '@ionic/angular';
import { BehaviorSubject } from 'rxjs';
import { environment } from 'src/environments/environment';
import { TitleCasePipe } from '@angular/common';

@Injectable({
    providedIn: 'root'
})
export class CommonService {
    private authData: BehaviorSubject<any> = new BehaviorSubject<any>({});
    private DeviseToken: BehaviorSubject<any> = new BehaviorSubject<any>({});


    constructor(private alertCtrl: AlertController, private toastCtrl: ToastController, private loadCtrl: LoadingController, private menu: MenuController, private titleCasePipe: TitleCasePipe) {
    }
    async alert(header: string, msg: string) {
        const alert = await this.alertCtrl.create({
            header: header,
            message: msg,
            buttons: ['OK']
        });
        return alert;
    }

    loading() {
        const load = this.loadCtrl.create({
            spinner: 'bubbles',
            message: 'Please wait...',
        });
        return load;
    }

    isAuthenticated() {
        return Object.keys(this.getLocalData(environment.AUTH_NAME)).length > 0;
    }

    setLocalData(key: string, data: any) {
        localStorage.setItem(key, JSON.stringify(data));
    }

    getLocalData(key: string) {
        if (localStorage.getItem(key)) {
            const data: any = localStorage.getItem(key);
            return JSON.parse(data);
        }
        return {};
    }

    removeLocalData(key?: any) {
        if (key) {
            localStorage.removeItem(key);
        } else {
            localStorage.clear();
        }
    }

    async notification(message: string, isError?: boolean) {
        const toast = await this.toastCtrl.create({
            message: message,
            duration: 2000,
            position: 'bottom',
            cssClass: isError ? 'toast-error' : 'toast-success'
        });
        await toast.present();
    }

    convertSlug(text: string) {
        return text.toLowerCase().replace(/ /g, '-').replace(/[^\w-]+/g, '');
    }

    stringWithDots(val: string) {
        return val.length <= 8 ? val : val.slice(0, 4) + '...' + val.slice(-4);
    }

    setAuthData(data: any) {
        console.log(data);
        this.authData.next(data);
    }

    getAuthData() {
        return this.authData.asObservable();
    }
    setDeviceToken(data: any) {
        console.log(data);
        this.DeviseToken.next(data);
    }

    getDeviceToken() {
        return this.DeviseToken.asObservable();
    }

    toggleMenu() {
        this.menu.toggle();
    }

    errorMsg(formCntrl: any) {
        let val: any = Object.keys(formCntrl);
        let fieldName: string = '';
        for (let i = 0; i < val.length; i++) {
            if (formCntrl[val[i]].errors !== null) {
                fieldName = val[i];
                val = formCntrl[val[i]];
                break;
            }
        }
        const err: any = Object.keys(val.errors);
        let msg = '';
        if (err[0] === 'required') {
            msg = `${fieldName.replace('_', ' ')} required`;
        } else if (err[0] === 'pattern') {
            msg = `${fieldName === 'mobile' ? 'Enter a valid Phone No with 10 digit' : fieldName.replace('_', ' ') + 'Invalid format'}`;
        } else if (err[0] === 'minlength') {
            msg = fieldName.replace('_', ' ') + ' should be ' + val.errors.minlength.requiredLength + ' chracters';
        } else if (err[0] === 'maxlength') {
            msg = fieldName.replace('_', ' ') + ' should be ' + val.errors.maxlength.requiredLength + ' chracters';
        } else if (err[0] === 'email') {
            msg = 'Invalid email format';
        }
        return this.titleCasePipe.transform(msg);
    }

    groupBy(data: any, field: string) {
        const g = data.reduce((group: any, arr: any) => {
            const val = arr[field];
            // const { plan_category } = arr;
            group[val] = group[val] ?? [];
            group[val].push(arr);
            return group;
        }, {});
        const dataArray: any = [];
        Object.keys(g)?.forEach((f: string) => {
            dataArray.push({
                category: f,
                data: g[f]
            });
        });
        return dataArray;
    }
}
