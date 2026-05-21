import { Injectable } from '@angular/core';

import { HttpClient, HttpErrorResponse } from '@angular/common/http';

import { Observable, of, throwError } from 'rxjs';
import { catchError, retry, map } from 'rxjs/operators';
import { environment } from 'src/environments/environment';
import { RestApi } from '../interfaces/common/rest-api';


@Injectable({
  providedIn: 'root'
})
export class PerfilesService {
  private url: string = 'perfiles/';
  constructor(private _http: HttpClient) { }

  list(): Observable<RestApi> {
    let apiURL = `${environment.backendApiUrl}${this.url}list`;
    return this._http.get<RestApi>(apiURL)
    .pipe(
      catchError(this.handleError)
    );
  }

  listByUser(id: number) {
    let apiURL = `${environment.backendApiUrl}${this.url}userlist/${id}`;
    return this._http.get<RestApi>(apiURL)
    .pipe(
      catchError(this.handleError)
    );
  }

  save(form:any, type:string) {
    let apiURL = type === 'New' ? `${environment.backendApiUrl}${this.url}add` : `${environment.backendApiUrl}${this.url}edit`;
    return this._http.post<any>(`${apiURL}`, JSON.stringify(form))
    .pipe(map(response=> {
      console.log('respuesta add perfil ', response);
      if (response.success) {
        console.log('sessionService add perfil',response);
      }
      return response;
    }));
  }

  saveMenus(form:any) {
    let apiURL = `${environment.backendApiUrl}${this.url}saveMenus`;
    return this._http.post<any>(`${apiURL}`, JSON.stringify(form))
    .pipe(map(response=> {
      console.log('respuesta add perfil ', response);
      if (response.success) {
        console.log('sessionService add perfil',response);
      }
      return response;
    }));
  }

  remove(id: number) {
    let apiURL = `${environment.backendApiUrl}${this.url}delete/${id}`;
    return this._http.delete<any>(`${apiURL}`)
    .pipe(map(response=> {
      console.log('respuesta remove perfil ', response);
      if (response.success) {
        console.log('sessionService remove perfil',response);
      }
      return response;
    }));
  }

  getMenus(idPerfil:number) {
    let apiURL = `${environment.backendApiUrl}${this.url}getMenus/${idPerfil}`;
    return this._http.get<any>(`${apiURL}`)
    .pipe(map(response=> {
      console.log('respuesta getMenus perfil ', response);
      if (response.success) {
        console.log('sessionService getMenus perfil',response);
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
