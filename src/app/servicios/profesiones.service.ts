import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from './../../environments/environment';
import { RestApi } from '../interfaces/common/rest-api';
import { catchError, map } from 'rxjs/operators';
import { handleError } from '@utils/error-handler';

@Injectable({
  providedIn: 'root'
})
export class ProfesionesService {
  private _http = inject(HttpClient);


  private url = 'profesiones/';

  list(): Observable<RestApi> {
    const apiURL = `${environment.backendApiUrl}${this.url}list`;
    console.log(' ApiUrl:',apiURL);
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

  save(form:Record<string, unknown>) {
    const apiURL = `${environment.backendApiUrl}${this.url}save`;
    return this._http.post<RestApi>(`${apiURL}`, form)
    .pipe(map(response=> {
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

    /**
   * metodo para eliminar la red social cuyo id se recibe
   * @param id
   */
  delete(id: number) {
    const apiURL = `${environment.backendApiUrl}${this.url}delete/${id}`;
    return this._http.delete<RestApi>(`${apiURL}`)
    .pipe(map(response=> {
      console.log('respuesta remove profesiones ', response);
      if (response.success) {
        console.log('sessionService remove profesiones',response);
      }
      return response;
    }));
  }


}
