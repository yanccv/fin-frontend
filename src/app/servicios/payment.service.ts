import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpResponse, HttpParams, HttpErrorResponse } from '@angular/common/http';
import { catchError, retry, take, tap, map } from 'rxjs/operators';
import { BehaviorSubject, Observable, of, throwError } from 'rxjs';
import { environment } from './../../environments/environment';
import { RestApi } from '../interfaces/common/rest-api';

@Injectable({
  providedIn: 'root'
})
export class PaymentService {
  private url: string = 'pay/';
  constructor(private _http: HttpClient) { }

  payInscripcion(form: any, total: any) {

    let apiURL = `${environment.backendApiUrl}${this.url}pay`;
    return this._http.post<any>(`${apiURL}`, JSON.stringify({"courses": form, total}))
      .pipe(
        map(response=> {
          if (response.success) {
            window.open(response.url, '_blank');
            console.log('payService payInscripcion', response);
          }
          return response;
        }),
        catchError(this.handleError)
      );
  }

  registerPayment(result: any) {
    let apiURL = `${environment.backendApiUrl}${this.url}registerPay`;
    return this._http.post<any>(`${apiURL}`, JSON.stringify(result))
      .pipe(
        map(response=> {
          if (response.success) {
            console.log('payService payInscripcion', response);
          }
          return response;
        }),
        catchError(this.handleError)
      );
  }

  private handleError(error: HttpErrorResponse) {
    if (error.status === 0) {
      // A client-side or network error occurred. Handle it accordingly.
      console.error('An error occurred:', error.error);
    } else {
      // The backend returned an unsuccessful response code.
      // The response body may contain clues as to what went wrong.
      console.error(
        `Backend returned code ${error.status}, ` +
        `body was: ${error.error}`);
    }
    // Return an observable with a user-facing error message.
    return throwError(() => 
      'Something bad happened; please try again later.');
  }
}
