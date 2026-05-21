import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpResponse, HttpParams, HttpErrorResponse } from '@angular/common/http';
import { catchError, retry, take, tap, map } from 'rxjs/operators';
import { BehaviorSubject, Observable, of, throwError } from 'rxjs';
import { environment } from './../../environments/environment';
import { RestApi } from '../interfaces/common/rest-api';
import { PublishSession } from '../interfaces/session/publish-session';
@Injectable({
  providedIn: 'root'
})
export class SessionsService {

  private publishSessionSubject = new BehaviorSubject<PublishSession[]>([]);
  publishSession$ = this.publishSessionSubject.asObservable();

  private url: string = 'session/';
  constructor(private _http: HttpClient) { }

  updatePrice(form:any) {
    let apiURL = `${environment.backendApiUrl}${this.url}updateprice`;
    return this._http.put<any>(`${apiURL}`, JSON.stringify(form))
    .pipe(map(response=> {
      console.log('respuesta sessionService updatePrice ', response);

      if (response.success) {
        console.log('sessionService price update',response);
      }
      return response;
    }));
  }

  getSessions(ids:string, paid = 0) {
    let apiURL = `${environment.backendApiUrl}${this.url}sessions`;
    return this._http.post<any>(`${apiURL}`, JSON.stringify({"ids": ids, "paid": paid}))
    .pipe(map(response=> {
      console.log('respuesta sessionService geSessions ', response);

      if (response.success) {
        console.log('sessionService price geSessions',response);
      }
      return response;
    }));
  }

  publish(id = null): Observable<RestApi> {
    console.log('id in service ', id);
    // let apiURL = `${this.url}list` + (id == 0 ? `/0` : '');
    let apiURL = `${environment.backendApiUrl}${this.url}publish` + (id == null ? '' : `/` +(id == 0 ? `0` : id));
    return this._http.get<RestApi>(apiURL)
    .pipe(
      catchError(this.handleError)
    );
  }

  details(id = 0): Observable<RestApi> {
    console.log('id in service ', id);
    // let apiURL = `${this.url}list` + (id == 0 ? `/0` : '');
    let apiURL = `${environment.backendApiUrl}${this.url}details` + (id === 0 ? '' : `/` +(id == 0 ? `0` : id));
    return this._http.get<RestApi>(apiURL)
    .pipe(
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
