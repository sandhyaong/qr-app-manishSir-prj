// import { HttpClient, HttpHeaders, HttpParams } from "@angular/common/http";
// import { Injectable } from "@angular/core";
// import { catchError, Observable, of } from "rxjs";
// import { environment } from "src/environments/environment";
// import { CommonService } from "./common.service";
import { HttpClient, HttpEvent, HttpHeaders, HttpParams, HttpRequest } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { catchError, map, Observable, of, take } from "rxjs";
import { CommonService } from "src/app/shared/services/common.service";
import { environment } from "src/environments/environment";

@Injectable({
    providedIn: "root",
})
export class ApiService {
    // getmethod1(arg0: string) {
    //   throw new Error('Method not implemented.');
    // }
    private readonly headers = new HttpHeaders({
  'Accept': 'application/json',
//   'Content-Type': 'application/json'
});
    private readonly api = `${environment.API_URL}/api/`;
    private readonly api1 = `${environment.API_URL}/api/`;

    constructor(private http: HttpClient, private readonly common: CommonService) { }

    get(url: string, data?: any): Observable<any> {
        return this.http.get<any>(`${this.api}${url}`).pipe(catchError(this.handleError(url, [])));
    } 
    download(url: string, data?: any): Observable<any> {
        return this.http.get<any>(`${url}`).pipe(catchError(this.handleError(url, [])));
    }

    post(url: string, data?: any): Observable<any> {
        return this.http.post<any>(`${this.api}${url}`, data, { headers: this.headers }).pipe(catchError(this.handleError(url, [])));
    }
    delete(url: string): Observable<any> {
        return this.http.delete<any>(`${this.api}${url}`).pipe(catchError(this.handleError(url, [])));
    }
    put(url: string, data: any): Observable<any> {
        return this.http.put<any>(`${this.api}${url}`, data).pipe(catchError(this.handleError(url, [])));
    }

    // uploadFiles(data: FormData): Observable<any> {
    //     const httpOptions = {
    //       headers: new HttpHeaders({
    //         'Accept': 'application/json',
    //         'Access-Control-Allow-Origin': '*',
    //         'Content-Type': 'application/x-www-form-urlencoded'
    //         // Do not set Content-Type, it should be automatically set by the browser to multipart/form-data
    //       })
    //     };
    
    //     // return this.http.post('https://localhost:44314/api/Admin/UploadFile', data, httpOptions);

    //     const req = new HttpRequest(
    //         'POST',
    //         `https://localhost:44314/api/Admin/UploadFile`,
    //         data,
    //         {
    //           headers: new HttpHeaders({ 'content-type': 'multipart/form-data' }),
    //           reportProgress: true,
    //           responseType: 'json',
    //         }
    //       );
    //       return req;
    //   }


      uploadFiles(formData: FormData): Observable<HttpEvent<any>> {
        const req = new HttpRequest(
          'POST',
          `https://localhost:44314/api/Admin/UploadFile`,
          formData,
          {
            // Do not manually set the Content-Type header
            reportProgress: true,
            responseType: 'json'
          }
        );
    
        return this.http.request(req);
      }
    public getmethod1(endpoint: string,data ?: any): Observable<any> {

        const url = `${this.api}/${endpoint}`;

        return this.http.get(url,data);

      }
      public getmethod2(endpoint: string,data ?: any): Observable<any> {

        const url = `${this.api1}${endpoint}`;

        return this.http.get(url,data);

      }

      getBlob(url: string) {
        return this.http.get(url, { observe: 'body', responseType: 'arraybuffer' }).pipe(take(1), map((arrayBuffer) =>
            btoa(Array.from(new Uint8Array(arrayBuffer)).map((b) => String.fromCharCode(b)).join(''))))
    }
    handleError<T>(operation = "operation", result?: T) {
        return (error: any): Observable<T> => {
            return of(error as T);
        };
    }
    
}





