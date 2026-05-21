import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpResponse, HttpParams, HttpErrorResponse } from '@angular/common/http';
import { catchError, retry } from 'rxjs/operators';
// import { Observable } from 'rxjs/Rx';
import { Observable, of, throwError } from 'rxjs';
import { environment } from './../../environments/environment';
import { Course } from '../interfaces/course/course';
import { RestApi } from '../interfaces/common/rest-api';

@Injectable({
  providedIn: 'root'
})
export class CoursesService {

  private url: string = 'course/';

  constructor(private _http: HttpClient) {

    console.log(environment.backendApiUrl);
    
  }

  list(id = null): Observable<RestApi> {
    console.log('id in service ', id);
    // let apiURL = `${this.url}list` + (id == 0 ? `/0` : '');
    let apiURL = `${environment.backendApiUrl}${this.url}publish` + (id == null ? '' : `/` +(id == 0 ? `0` : id));
    console.log(apiURL);
    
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
