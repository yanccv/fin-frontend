import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from './../../environments/environment';
import { RestApi } from '../interfaces/common/rest-api';
import { catchError, map } from 'rxjs/operators';
import { handleError } from '@utils/error-handler';

@Injectable({
  providedIn: 'root'
})
export class PublicidadService {
  private _http = inject(HttpClient);


  private url = 'publicidad/';

  listall(type: string): Observable<RestApi> {
    let params = new HttpParams();
      params = params.set('type', type);
    const apiURL = `${environment.backendApiUrl}${this.url}listall`;
    return this._http.get<RestApi>(apiURL, {params: params}).pipe(
      catchError(handleError)
    );
  }

  save(form: unknown, isNew: boolean): Observable<RestApi> {
    console.log('Servicio de Publicidad - save', form, isNew);

    const apiURL = isNew === false ? `${environment.backendApiUrl}${this.url}add` : `${environment.backendApiUrl}${this.url}edit`;
    return this._http.post<RestApi>(`${apiURL}`, form).pipe(
      map(response => {
        console.log('reponse Save', response);

        return response;
      })
    );
  }

  delete(id: number): Observable<RestApi> {
    const apiURL = `${environment.backendApiUrl}${this.url}delete/${id}`;
    return this._http.delete<RestApi>(apiURL).pipe(
      map(response => {
        return response;
      })
    );
  }

  uploadFiles(id: number, files: File[]): Observable<RestApi> {
    const apiURL = `${environment.backendApiUrl}${this.url}upload/${id}`;
    const formData = new FormData();
    files.forEach(file => {
      formData.append('files[]', file, file.name);
    });

    // No es necesario establecer el Content-Type, el navegador lo hace automáticamente con FormData
    return this._http.post<RestApi>(apiURL, formData).pipe(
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
    )
    .pipe(
      catchError(handleError)
    );
  }


}
