import { Injectable } from '@angular/core';
import { NavController } from '@ionic/angular';
import { HttpInterceptor, HttpRequest, HttpHandler, HttpEvent, HttpErrorResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { environment } from 'src/environments/environment';
import { CommonService } from '../services/common.service';

@Injectable({
    providedIn: 'root'
})
export class Authinterceptor implements HttpInterceptor {

    constructor(private common: CommonService, private navCtrl: NavController) { }
    intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
        if (!request.url.includes('sign-in')&&!request.url.includes('UserAuthentication')) {
            const tokenData = this.common.getLocalData(environment.AUTH_NAME);
            if (typeof tokenData === 'string' && tokenData !== '') {
                const headers = {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json',
                    'Authorization': `Bearer ${tokenData}`
                };
                request = request.clone({
                    setHeaders: headers
                });
            }
        }

        return next.handle(request).pipe(tap(() => { },
            (err: any) => {
                if (err instanceof HttpErrorResponse) {
                    if (err.status !== 401) {
                        return;
                    }
                    this.common.removeLocalData();
                    // this.navCtrl.navigateRoot('/sign-in');
                }
            }));
    }
}
