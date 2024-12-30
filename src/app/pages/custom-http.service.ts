import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, catchError } from 'rxjs';
import { environment } from 'src/environments/environment';


@Injectable({
  providedIn: 'root'
})
export class CustomHttpService {

  private readonly api = `${environment.API_URL}/v1/`;
  private readonly api1 = `${environment.API_URL}/v1//post//get`;


    constructor(private http: HttpClient,) { }

    get(url: string, data?: any): Observable<any> {
        return this.http.get<any>(`${this.api}${url}`).pipe(catchError(this.handleError(url, [])));
    }
  handleError(url: string, arg1: never[]): any {
    throw new Error('Method not implemented.');
  }

    post(url: string, data: any): Observable<any> {
        return this.http.post<any>(`${this.api}${url}`, data).pipe(catchError(this.handleError(url, [])));
    }
    

    getAllNewsCategories(url: '/news/categories', data?: any): Observable<any> {
      return this.http.get<any>(`${this.api1}${url}`).pipe(catchError(this.handleError(url, [])));
  }
  getAllCities(url: 'post//get/news/categories', data?: any): Observable<any> {
      return this.http.get<any>(`${this.api}${url}`).pipe(catchError(this.handleError(url, [])));
  }
}
