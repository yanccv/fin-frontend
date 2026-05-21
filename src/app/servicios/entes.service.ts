import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpResponse, HttpParams, HttpErrorResponse } from '@angular/common/http';
import { catchError, retry, map } from 'rxjs/operators';
// import { Observable } from 'rxjs/Rx';
import { Observable, of, throwError } from 'rxjs';
import { environment } from './../../environments/environment';
import { RestApi } from '../interfaces/common/rest-api';

@Injectable({
  providedIn: 'root'
})
export class EntesService {

  private url: string = 'entes/';

  constructor(private _http: HttpClient) { }

  list(): Observable<RestApi> {
    // let apiURL = `${this.url}list` + (id == 0 ? `/0` : '');
    let apiURL = `${environment.backendApiUrl}${this.url}list`;
    console.log(apiURL);

    return this._http.get<RestApi>(apiURL)
    .pipe(
      catchError(this.handleError)
    );
  }

  get(id: number) {
    let apiURL = `${environment.backendApiUrl}${this.url}get` + (id == null ? '' : `/` +(id == 0 ? `0` : id));
    console.log(apiURL);

    return this._http.get<RestApi>(apiURL)
    .pipe(
      catchError(this.handleError)
    );
  }

  add(form: any) {
    let apiURL = `${environment.backendApiUrl}${this.url}add`;
    return this._http.post<any>(`${apiURL}`, form)
    .pipe(map(response=> {
      console.log('respuesta save ente ', response);
      if (response.success) {
        console.log('sessionService save ente',response);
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
