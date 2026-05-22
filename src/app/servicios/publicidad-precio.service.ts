import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { RestApi } from '../interfaces/common/rest-api';
import { catchError, map } from 'rxjs/operators';
import { handleError } from '@utils/error-handler';

@Injectable({
  providedIn: 'root'
})
export class PublicidadPrecioService {
  private _http = inject(HttpClient);


  private url = 'publicity-price/';

  list(id = null): Observable<RestApi> {
    console.log('id in service Secciones de Publicidad ', id);
    const apiURL = `${environment.backendApiUrl}${this.url}list` + (id == null ? '' : `/` +(id == 0 ? `0` : id));
    console.log(apiURL);

    return this._http.get<RestApi>(apiURL)
    .pipe(
      catchError(handleError)
    );
  }

  listall(): Observable<RestApi> {
    const apiURL = `${environment.backendApiUrl}${this.url}listall`;
    console.log('listall apiUrl', apiURL);
    return this._http.get<RestApi>(apiURL)
    .pipe(
      catchError(handleError)
    );
  }

  /**
   * metodo para eliminar la red social cuyo id se recibe
   * @param id
   */
  delete(id: number) {
    const apiURL = `${environment.backendApiUrl}${this.url}delete/${id}`;
    return this._http.delete<RestApi>(`${apiURL}`)
    .pipe(map(response=> {
      console.log('respuesta remove pages ', response);
      if (response.success) {
        console.log('pagesService remove pages',response);
      }
      return response;
    }));
  }

    save(form:Record<string, unknown>, type:boolean) {
    const apiURL = type === true ? `${environment.backendApiUrl}${this.url}add` : `${environment.backendApiUrl}${this.url}edit`;
    return this._http.post<RestApi>(`${apiURL}`, form)
    .pipe(map(response=> {
      console.log('respuesta add perfiles ', response);
      if (response.success) {
        console.log('sessionService add perfiles',response);
      }
      return response;
    }));
  }


    search(form:{searchFrase:string; page:number; numRows:number}) {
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



  listFormatted(): Observable<RestApi> {
    const apiURL = `${environment.backendApiUrl}publicity-price/list-formatted`;
    return this._http.get<RestApi>(apiURL).pipe(
      catchError(handleError)
    );
  }
}
