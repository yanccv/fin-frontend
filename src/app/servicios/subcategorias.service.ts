import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from './../../environments/environment';
import { RestApi } from '../interfaces/common/rest-api';
import { catchError, map } from 'rxjs/operators';
import { Subcategoria } from '@interfaces/categoria/subcategoria';
import { handleError } from '@utils/error-handler';

@Injectable({
  providedIn: 'root'
})
export class SubcategoriasService {
  private _http = inject(HttpClient);


  private url = 'subcategorias/';

  listall(): Observable<RestApi> {
    const apiURL = `${environment.backendApiUrl}${this.url}listall`;
    return this._http.post<RestApi>(apiURL, null)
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

  save(form: Subcategoria, isNew: boolean): Observable<RestApi> {
    const apiURL = isNew
      ? `${environment.backendApiUrl}${this.url}add`
      : `${environment.backendApiUrl}${this.url}edit`;
    return this._http.post<RestApi>(apiURL, form)
      .pipe(map(response => {
        return response;
      }));
  }

  search(idcategoria: number): Observable<RestApi> {
    const apiURL = `${environment.backendApiUrl}${this.url}search`;
    return this._http.post<RestApi>(apiURL, { idcategoria })
      .pipe(
        catchError(handleError)
      );
  }

  getByCategoria(id: number): Observable<RestApi> {
    const apiURL = `${environment.backendApiUrl}${this.url}getByCategoria/${id}`;
    return this._http.get<RestApi>(apiURL).pipe(
      catchError(handleError)
    );
  }
}
