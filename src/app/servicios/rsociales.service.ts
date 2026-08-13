import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from './../../environments/environment';
import { RestApi } from '../interfaces/common/rest-api';
import { catchError, map } from 'rxjs/operators';
import { handleError } from '@utils/error-handler';
import { safeLocalStorage } from '@utils/platform';

@Injectable({
  providedIn: 'root'
})
export class RsocialesService {
  private _http = inject(HttpClient);


  private url = 'rsociales/';

  /**
   * Lista todas las Redes Sociales Indiferentemente si estan o no habilitadas
   * @returns
   */
  listallRSS(): Observable<RestApi> {
    const apiURL = `${environment.backendApiUrl}${this.url}listall`;
    return this._http.get<RestApi>(apiURL)
    .pipe(
      catchError(handleError)
    );
  }


  /**
   * Lista todas las redes sociales del usuario que se reciba en [userid]
   * @param userId Id del Usuario
   * @returns
   */
  listRssByUser(userId: number = JSON.parse(safeLocalStorage.getItem('userInfo')!).id) {
    const apiURL = `${environment.backendApiUrl}${this.url}listRssByUser` + (userId == null ? '' : `/` +(userId == 0 ? `0` : userId));
    return this._http.get<RestApi>(apiURL)
    .pipe(
      catchError(handleError)
    );
  }


  // listRSS(userId = true): Observable<RestApi> {
  // }

  updateRSS(form: unknown) {
    const apiURL = `${environment.backendApiUrl}${this.url}update`;
    return this._http.post<RestApi>(`${apiURL}`, form)
    .pipe(map(response=> {
      console.log('respuesta save redessociales ', response);
      if (response.success) {
        console.log('sessionService save redessociales',response);
      }
      return response;
    }));
  }

  add(form: unknown) {
    const apiURL = `${environment.backendApiUrl}${this.url}add`;
    return this._http.post<RestApi>(`${apiURL}`, form)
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
  saveRss(form: unknown) {
    const apiURL = `${environment.backendApiUrl}${this.url}saveRss`;
    return this._http.post<RestApi>(`${apiURL}`, form)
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
    const apiURL = `${environment.backendApiUrl}${this.url}deleteRss/${id}`;
    return this._http.delete<RestApi>(`${apiURL}`)
    .pipe(map(response=> {
      console.log('respuesta remove rsocial ', response);
      if (response.success) {
        console.log('sessionService remove rsocial',response);
      }
      return response;
    }));
  }


}
