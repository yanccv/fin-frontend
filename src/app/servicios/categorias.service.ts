import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from './../../environments/environment';
import { RestApi } from '../interfaces/common/rest-api';
import { catchError, map } from 'rxjs/operators';
import { Categoria } from '@interfaces/categoria/categoria';
import { handleError } from '@utils/error-handler';

@Injectable({
  providedIn: 'root'
})
export class CategoriasService {
  private _http = inject(HttpClient);


  private url = 'categorias/';

  list(): Observable<RestApi> {
    const apiURL = `${environment.backendApiUrl}${this.url}list`;
    return this._http.get<RestApi>(apiURL).pipe(
      catchError(handleError)
    );
  }

  listall(): Observable<RestApi> {
    const apiURL = `${environment.backendApiUrl}${this.url}listall`;
    return this._http.get<RestApi>(apiURL)
      .pipe(
        catchError(handleError)
      );
  }

  delete(id: number): Observable<RestApi> {
    const apiURL = `${environment.backendApiUrl}${this.url}delete/${id}`;
    return this._http.delete<RestApi>(apiURL)
      .pipe(map(response => {
        return response;
      }));
  }

  save(form: Categoria, isNew: boolean): Observable<RestApi> {
    const apiURL = isNew
      ? `${environment.backendApiUrl}${this.url}add`
      : `${environment.backendApiUrl}${this.url}edit`;
    return this._http.post<RestApi>(apiURL, form)
      .pipe(map(response => {
        return response;
      }));
  }

  get(id: number) {
    const apiURL = `${environment.backendApiUrl}${this.url}get/${id}`;
    console.log(apiURL);

    return this._http.get<RestApi>(apiURL)
    .pipe(
      catchError(handleError)
    );
  }

  search(form: { searchFrase: string; page: number; numRows: number }): Observable<RestApi> {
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
      catchError(handleError)
    );
  }


}
