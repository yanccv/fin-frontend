import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';

import { Observable, of, throwError } from 'rxjs';
import { catchError, retry, map } from 'rxjs/operators';
import { environment } from 'src/environments/environment';
import { RestApi } from '../interfaces/common/rest-api';

@Injectable({
  providedIn: 'root'
})
export class MenusService {
  private url: string = 'menu/';
  constructor(private _http: HttpClient) { }

  list(): Observable<RestApi> {
    let apiURL = `${environment.backendApiUrl}${this.url}list`;
    return this._http.get<RestApi>(apiURL)
    .pipe(
      catchError(this.handleError)
    );
  }

  listByUser(id: number): Observable<RestApi> {
    let apiURL = `${environment.backendApiUrl}${this.url}listByUser/${id}`;
    return this._http.get<RestApi>(apiURL)
    .pipe(
      catchError(this.handleError)
    );
  }


  save(form:any, type: string) {
    let apiURL = type === 'New' ? `${environment.backendApiUrl}${this.url}add` : `${environment.backendApiUrl}${this.url}edit`;
    return this._http.post<any>(`${apiURL}`, JSON.stringify(form))
    .pipe(map(response=> {
      console.log('respuesta add menus ', response);
      if (response.success) {
        console.log('sessionService add menus',response);
      }
      return response;
    }));
  }

  move(id:number, type:string) {
    let apiURL = `${environment.backendApiUrl}${this.url}move`;
    return this._http.post<any>(`${apiURL}`, JSON.stringify({"id": id, "type": type}))
    .pipe(map(response => {
      console.log('respuesta menu > move ', response);
      if (response.success) {
        console.log('Todo Bien en menu > move');
      } else {
        console.log('algo salio mal en menu > move');
      }
      return response;
    })

    )
  }

  // edit(form) {
  //   let apiURL = `${environment.backendApiUrl}${this.url}edit`;
  //   return this._http.post<any>(`${apiURL}`, JSON.stringify(form))
  //   .pipe(map(response=> {
  //     console.log('respuesta add menus ', response);
  //     if (response.success) {
  //       console.log('sessionService add menus',response);
  //     }
  //     return response;
  //   }));
  // }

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
