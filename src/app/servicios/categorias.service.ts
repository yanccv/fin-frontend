import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { environment } from './../../environments/environment';
import { RestApi } from '../interfaces/common/rest-api';
import { catchError, map } from 'rxjs/operators';
import { Categoria } from '@interfaces/categoria/categoria';

@Injectable({
  providedIn: 'root'
})
export class CategoriasService {

  private url: string = 'categorias/';

  constructor(private _http: HttpClient) { }

  list(): Observable<RestApi> {
    const apiURL = `${environment.backendApiUrl}${this.url}list`;
    return this._http.get<RestApi>(apiURL).pipe(
      catchError(this.handleError)
    );
  }

  listall(): Observable<RestApi> {
    const apiURL = `${environment.backendApiUrl}${this.url}listall`;
    return this._http.get<RestApi>(apiURL)
      .pipe(
        catchError(this.handleError)
      );
  }

  delete(id: number): Observable<any> {
    const apiURL = `${environment.backendApiUrl}${this.url}delete/${id}`;
    return this._http.delete<any>(apiURL)
      .pipe(map(response => {
        return response;
      }));
  }

  save(form: Categoria, isNew: boolean): Observable<any> {
    const apiURL = isNew
      ? `${environment.backendApiUrl}${this.url}add`
      : `${environment.backendApiUrl}${this.url}edit`;
    return this._http.post<any>(apiURL, JSON.stringify(form))
      .pipe(map(response => {
        return response;
      }));
  }

  // getById(id: number) {
  //   const apiURL = `${environment.backendApiUrl}${this.url}get/${id}`;
  //   return this._http.get<any>(`${apiURL}`)
  //     .pipe(
  //       catchError(this.handleError)
  //     );
  // }

  get(id: number) {
    let apiURL = `${environment.backendApiUrl}${this.url}get/${id}`;
    console.log(apiURL);

    return this._http.get<any>(apiURL)
    .pipe(
      catchError(this.handleError)
    );
  }

  search(form: any): Observable<RestApi> {
    const apiURL = `${environment.backendApiUrl}${this.url}search`;
    return this._http.get<RestApi>(
      apiURL,
      {
        params: {
          searchPhrase: form.searchFrase,
          page: form.page + 1,
          numRows: form.numRows
        }
      }
    ).pipe(
      catchError(this.handleError)
    );
  }

  private handleError(error: HttpErrorResponse) {
    if (error.status === 0) {
      console.error('An error occurred:', error.error);
    } else {
      console.error(`Backend returned code ${error.status}, body was: ${error.error}`);
    }
    return throwError(() => 'Something bad happened; please try again later.');
  }
}
