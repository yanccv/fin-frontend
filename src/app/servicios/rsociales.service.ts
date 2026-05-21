import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { environment } from './../../environments/environment';
import { RestApi } from '../interfaces/common/rest-api';
import { catchError, retry, map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class RsocialesService {

  private url: string = 'rsociales/';
  constructor(private _http: HttpClient) { }

  /**
   * Lista todas las Redes Sociales Indiferentemente si estan o no habilitadas
   * @returns
   */
  listallRSS(): Observable<RestApi> {
    let apiURL = `${environment.backendApiUrl}${this.url}listall`;
    return this._http.get<RestApi>(apiURL)
    .pipe(
      catchError(this.handleError)
    );
  }


  /**
   * Lista todas las redes sociales del usuario que se reciba en [userid]
   * @param userId Id del Usuario
   * @returns
   */
  listRssByUser(userId: number = JSON.parse(localStorage.getItem('userInfo')!).id) {
    let apiURL = `${environment.backendApiUrl}${this.url}listRssByUser` + (userId == null ? '' : `/` +(userId == 0 ? `0` : userId));
    return this._http.get<RestApi>(apiURL)
    .pipe(
      catchError(this.handleError)
    );
  }


  // listRSS(userId = true): Observable<RestApi> {
  // }

  updateRSS(form: any) {
    let apiURL = `${environment.backendApiUrl}${this.url}update`;
    return this._http.post<any>(`${apiURL}`, form)
    .pipe(map(response=> {
      console.log('respuesta save redessociales ', response);
      if (response.success) {
        console.log('sessionService save redessociales',response);
      }
      return response;
    }));
  }

  add(form: any) {
    let apiURL = `${environment.backendApiUrl}${this.url}add`;
    return this._http.post<any>(`${apiURL}`, form)
    .pipe(map(response=> {
      console.log('respuesta save impuestos ', response);
      if (response.success) {
        console.log('sessionService save impuestos',response);
      }
      return response;
    }));
  }

  /**
   * Metodo Para Guardar la red social cuando es nueva o se modifica
   * @param form Formulario con la informacion
   * @returns retorna en data el array q se acaba de guardar
   */
  saveRss(form: any) {
    let apiURL = `${environment.backendApiUrl}${this.url}saveRss`;
    return this._http.post<any>(`${apiURL}`, form)
    .pipe(map(response=> {
      console.log('respuesta save rsocial ', response);
      if (response.success) {
        console.log('sessionService save rsocial',response);
      }
      return response;
    }));
  }

  /**
   * metodo para eliminar la red social cuyo id se recibe
   * @param id
   */
  removeRss(id: number) {
    let apiURL = `${environment.backendApiUrl}${this.url}deleteRss/${id}`;
    return this._http.delete<any>(`${apiURL}`)
    .pipe(map(response=> {
      console.log('respuesta remove rsocial ', response);
      if (response.success) {
        console.log('sessionService remove rsocial',response);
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
