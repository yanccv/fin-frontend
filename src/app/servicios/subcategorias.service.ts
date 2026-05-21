import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { environment } from './../../environments/environment';
import { RestApi } from '../interfaces/common/rest-api';
import { catchError, map } from 'rxjs/operators';
import { Subcategoria } from '@interfaces/categoria/subcategoria';

@Injectable({
  providedIn: 'root'
})
export class SubcategoriasService {

  private url: string = 'subcategorias/';

  constructor(private _http: HttpClient) { }

  listall(): Observable<RestApi> {
    const apiURL = `${environment.backendApiUrl}${this.url}listall`;
    return this._http.post<RestApi>(apiURL, null)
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

  save(form: Subcategoria, isNew: boolean): Observable<any> {
    const apiURL = isNew
      ? `${environment.backendApiUrl}${this.url}add`
      : `${environment.backendApiUrl}${this.url}edit`;
    return this._http.post<any>(apiURL, JSON.stringify(form))
      .pipe(map(response => {
        return response;
      }));
  }

  search(idcategoria: number): Observable<RestApi> {
    const apiURL = `${environment.backendApiUrl}${this.url}search`;
    return this._http.post<RestApi>(apiURL, JSON.stringify({ idcategoria }))
      .pipe(
        catchError(this.handleError)
      );
  }

  private handleError(error: HttpErrorResponse) {
    if (error.status === 0) {
      console.error('An error occurred:', error.error);
    } else {
      console.error(`Backend returned code ${error.status}, body was: ${error.error}`);
    }
        return throwError(() => 
          'Something bad happened; please try again later.');
      }
    
      getByCategoria(id: number): Observable<RestApi> {
        const apiURL = `${environment.backendApiUrl}${this.url}getByCategoria/${id}`;
        return this._http.get<RestApi>(apiURL).pipe(
          catchError(this.handleError)
        );
      }
}
