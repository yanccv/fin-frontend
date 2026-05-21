import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';

import { Observable, of, throwError } from 'rxjs';
import { catchError, retry, map } from 'rxjs/operators';
import { environment } from 'src/environments/environment';
import { RestApi } from '../interfaces/common/rest-api';

@Injectable({
  providedIn: 'root'
})
export class ImpuestosService {
  private url: string = 'impuestos/';
  constructor(private _http: HttpClient ) { }

  list(): Observable<RestApi> {
    let apiURL = `${environment.backendApiUrl}${this.url}list`;
    return this._http.get<RestApi>(apiURL)
    .pipe(
      catchError(this.handleError)
    );
  }

  add(form: any) {
    let apiURL = `${environment.backendApiUrl}${this.url}add`;
    return this._http.post<any>(`${apiURL}`, form)
    .pipe(map(response=> {
      console.log('respuesta save impuesto ', response);
      if (response.success) {
        console.log('sessionService save impuesto',response);
      }
      return response;
    }));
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
