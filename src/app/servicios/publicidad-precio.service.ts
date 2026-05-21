import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { environment } from '../../environments/environment';
import { RestApi } from '../interfaces/common/rest-api';
import { catchError, retry, map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class PublicidadPrecioService {

  private url: string = 'publicity-price/';

  constructor(private _http: HttpClient) { }

  list(id = null): Observable<RestApi> {
    console.log('id in service Secciones de Publicidad ', id);
    let apiURL = `${environment.backendApiUrl}${this.url}list` + (id == null ? '' : `/` +(id == 0 ? `0` : id));
    console.log(apiURL);

    return this._http.get<RestApi>(apiURL)
    .pipe(
      catchError(this.handleError)
    );
  }

  listall(): Observable<RestApi> {
    let apiURL = `${environment.backendApiUrl}${this.url}listall`;
    console.log('listall apiUrl', apiURL);
    return this._http.get<RestApi>(apiURL)
    .pipe(
      catchError(this.handleError)
    );
  }

  /**
   * metodo para eliminar la red social cuyo id se recibe
   * @param id
   */
  delete(id: number) {
    let apiURL = `${environment.backendApiUrl}${this.url}delete/${id}`;
    return this._http.delete<any>(`${apiURL}`)
    .pipe(map(response=> {
      console.log('respuesta remove pages ', response);
      if (response.success) {
        console.log('pagesService remove pages',response);
      }
      return response;
    }));
  }

  // save(form:any) {
  //   let apiURL = `${environment.backendApiUrl}${this.url}save`;
  //   return this._http.post<any>(`${apiURL}`, form)
  //   .pipe(map(response=> {
  //     return response;
  //   }));
  // }

    save(form:any, type:boolean) {
    let apiURL = type === true ? `${environment.backendApiUrl}${this.url}add` : `${environment.backendApiUrl}${this.url}edit`;
    return this._http.post<any>(`${apiURL}`, JSON.stringify(form))
    .pipe(map(response=> {
      console.log('respuesta add perfiles ', response);
      if (response.success) {
        console.log('sessionService add perfiles',response);
      }
      return response;
    }));
  }


    search(form:any) {
      let apiURL = `${environment.backendApiUrl}${this.url}search`;
      return this._http.get<RestApi>(
        apiURL,
        {
          params: {
            searchPhrase: form.searchFrase,
            page: form.page + 1,
            numRows: form.numRows
          }
        }
      )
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

  listFormatted(): Observable<RestApi> {
    const apiURL = `${environment.backendApiUrl}publicity-price/list-formatted`;
    return this._http.get<RestApi>(apiURL).pipe(
      catchError(this.handleError)
    );
  }
}
