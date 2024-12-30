import { HttpClient, HttpHeaders, HttpParams } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { catchError, Observable, of ,take,map} from "rxjs";
import { CommonService } from "src/app/shared/services/common.service";
import { environment } from "src/environments/environment";

@Injectable({
    providedIn: "root",
})
export class ApiService {
    private readonly api = `${environment.API_URL}/v1`;
   
    private readonly api1 = `${environment.API_URL}/v1/post//`;

    // private apiurl='http://localhost:3200/v1'
    private apiurl=`${environment.API_URL}/v1`;

    constructor(private http: HttpClient, private readonly common: CommonService) { }

    get(url: string, data?: any): Observable<any> {
        return this.http.get<any>(`${this.api}${url}`).pipe(catchError(this.handleError(url, [])));
    }

    get11(url: string, data?: any): Observable<any> {
        return this.http.get<any>(`${this.apiurl}${url}`).pipe(catchError(this.handleError(url, [])));
    }
   
   
   
    get1(url: string, params: Object = {}, isAccount = false): Observable<any> {
        const contextPath = isAccount === false ? this.api + 'post//' : this.api;
        return this.http.get(contextPath + url + this.appendParams(params))
      }

    post(url: string, data: any): Observable<any> {
        return this.http.post<any>(`${this.api}${url}`, data).pipe(catchError(this.handleError(url, [])));
    }
   
    handleError(url: string, arg1: never[]): (err: any, caught: Observable<any>) => import("rxjs").ObservableInput<any> {
        throw new Error("Method not implemented.");
    }



    getBlob(url: string) {
      return this.http.get(url, { observe: 'body', responseType: 'arraybuffer' }).pipe(take(1), map((arrayBuffer) =>
          btoa(Array.from(new Uint8Array(arrayBuffer)).map((b) => String.fromCharCode(b)).join(''))))
  }





////////// naveen  working services  ///////////////


    public getmethod1(endpoint: string,data ?: any): Observable<any> {
        const url = `${this.apiurl}/${endpoint}`;
        return this.http.get(url,data);
      }
      public getmethod(endpoint: string): Observable<any> {
        const url = `${this.apiurl}/${endpoint}`;
        return this.http.get(url);
      }
      public getmethod2(endpoint: string): Observable<any> {
        const url = `${this.api}/${endpoint}`;
        return this.http.get(url);
      }
    
      // Example POST request
      public postmethod(endpoint: string , data: any): Observable<any> {
        const url = `${this.apiurl}/${endpoint}`;
        return this.http.post(url, data);
      }
      postmethod2(url: string, data?: any): Observable<any> {
        return this.http.post<any>(`${this.api}${url}`, data).pipe(catchError(this.handleError(url, [])));
    }


     public  put(endpoint: string, data: any): Observable<any> {
      const url = `${this.apiurl}/${endpoint}`;
      return this.http.put(url, data);
    }

////////////////////////////////////// hwegefjydtghrbgjyvg   ////////////////////

    private appendParams(params: any) {
        let paramUrl = ""
        let keys: string[] = Object.keys(params)
        for (let i = 0; i < keys.length; i++) {
          i == 0 ? paramUrl += "?" : paramUrl += "&"
          paramUrl += keys[i] + "=" + params[keys[i]]
        }
        return paramUrl
      }
}