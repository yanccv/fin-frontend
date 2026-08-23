import { Injectable, inject } from '@angular/core';

import { HttpClient } from '@angular/common/http';

import { Observable } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { environment } from 'src/environments/environment';
import { RestApi } from '../interfaces/common/rest-api';
import { handleError } from '@utils/error-handler';


@Injectable({
  providedIn: 'root'
})
export class PerfilesService {
  private _http = inject(HttpClient);

  private url = 'perfiles/';

  list(): Observable<RestApi> {
    const apiURL = `${environment.backendApiUrl}${this.url}list`;
    return this._http.get<RestApi>(apiURL)
    .pipe(
      catchError(handleError)
    );
  }

  listByUser(id: number) {
    const apiURL = `${environment.backendApiUrl}${this.url}userlist/${id}`;
    return this._http.get<RestApi>(apiURL)
    .pipe(
      catchError(handleError)
    );
  }

  save(form:Record<string, unknown>, type:string) {
    const apiURL = type === 'New' ? `${environment.backendApiUrl}${this.url}add` : `${environment.backendApiUrl}${this.url}edit`;
    return this._http.post<RestApi>(`${apiURL}`, form)
    .pipe(map(response=> {
      console.log('respuesta add perfil ', response);
      if (response.success) {
        console.log('sessionService add perfil',response);
      }
      return response;
    }));
  }

  saveMenus(form:Record<string, unknown>) {
    const apiURL = `${environment.backendApiUrl}${this.url}saveMenus`;
    return this._http.post<RestApi>(`${apiURL}`, form)
    .pipe(map(response=> {
      console.log('respuesta add perfil ', response);
      if (response.success) {
        console.log('sessionService add perfil',response);
      }
      return response;
    }));
  }

  remove(id: number) {
    const apiURL = `${environment.backendApiUrl}${this.url}delete/${id}`;
    return this._http.delete<RestApi>(`${apiURL}`)
    .pipe(map(response=> {
      console.log('respuesta remove perfil ', response);
      if (response.success) {
        console.log('sessionService remove perfil',response);
      }
      return response;
    }));
  }

  getMenus(idPerfil:number) {
    const apiURL = `${environment.backendApiUrl}${this.url}getMenus/${idPerfil}`;
    return this._http.get<RestApi>(`${apiURL}`)
    .pipe(map(response=> {
      console.log('respuesta getMenus perfil ', response);
      if (response.success) {
        console.log('sessionService getMenus perfil',response);
      }
      return response;
    }));
  }

  saveOverrides(idperfil: number, overrides: { idmenu: number; action: string }[]) {
    const apiURL = `${environment.backendApiUrl}permisos/overrides`;
    return this._http.post<RestApi>(`${apiURL}`, { idperfil, overrides })
    .pipe(map(response=> {
      console.log("respuesta saveOverrides ", response);
      if (response.success) {
        console.log("sessionService saveOverrides",response);
      }
      return response;
    }));
  }


}
