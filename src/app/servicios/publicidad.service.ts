import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { environment } from './../../environments/environment';
import { RestApi } from '../interfaces/common/rest-api';
import { catchError, map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class PublicidadService {

  private url: string = 'publicidad/';

  constructor(private _http: HttpClient) { }

  listall(type: string): Observable<RestApi> {
    let params = new HttpParams();
      params = params.set('type', type);
    const apiURL = `${environment.backendApiUrl}${this.url}listall`;
    return this._http.get<RestApi>(apiURL, {params: params}).pipe(
      catchError(this.handleError)
    );
  }

  save(form: any, isNew: boolean): Observable<any> {
    console.log('Servicio de Publicidad - save', form, isNew);

    const apiURL = isNew === false ? `${environment.backendApiUrl}${this.url}add` : `${environment.backendApiUrl}${this.url}edit`;
    return this._http.post<any>(`${apiURL}`, JSON.stringify(form)).pipe(
      map(response => {
        console.log('reponse Save', response);

        return response;
      })
    );
  }

  delete(id: number): Observable<any> {
    const apiURL = `${environment.backendApiUrl}${this.url}delete/${id}`;
    return this._http.delete<any>(apiURL).pipe(
      map(response => {
        return response;
      })
    );
  }

  uploadFiles(id: number, files: File[]): Observable<any> {
    const apiURL = `${environment.backendApiUrl}${this.url}upload/${id}`;
    const formData = new FormData();
    files.forEach(file => {
      formData.append('files[]', file, file.name);
    });

    // No es necesario establecer el Content-Type, el navegador lo hace automáticamente con FormData
    return this._http.post(apiURL, formData).pipe(
      catchError(this.handleError)
    );
  }

  search(form:any): Observable<RestApi> {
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
    )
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
    return throwError(() => 'Something bad happened; please try again later.');
  }
}
