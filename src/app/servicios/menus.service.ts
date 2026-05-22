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
export class MenusService {
  private _http = inject(HttpClient);

  private url = 'menu/';

  list(): Observable<RestApi> {
    const apiURL = `${environment.backendApiUrl}${this.url}list`;
    return this._http.get<RestApi>(apiURL)
    .pipe(
      catchError(handleError)
    );
  }

  listByUser(id: number): Observable<RestApi> {
    const apiURL = `${environment.backendApiUrl}${this.url}listByUser/${id}`;
    return this._http.get<RestApi>(apiURL)
    .pipe(
      catchError(handleError)
    );
  }


  save(form:Record<string, unknown>, type: string) {
    const apiURL = type === 'New' ? `${environment.backendApiUrl}${this.url}add` : `${environment.backendApiUrl}${this.url}edit`;
    return this._http.post<RestApi>(`${apiURL}`, form)
    .pipe(map(response=> {
      console.log('respuesta add menus ', response);
      if (response.success) {
        console.log('sessionService add menus',response);
      }
      return response;
    }));
  }

  move(id:number, type:string) {
    const apiURL = `${environment.backendApiUrl}${this.url}move`;
    return this._http.post<RestApi>(`${apiURL}`, JSON.stringify({"id": id, "type": type}))
    .pipe(map(response => {
      console.log('respuesta menu > move ', response);
      if (response.success) {
        console.log('Todo Bien en menu > move');
      } else {
        console.log('algo salio mal en menu > move');
      }
      return response;
    })

    )
  }

  // edit(form) {
  //   let apiURL = `${environment.backendApiUrl}${this.url}edit`;
  //   return this._http.post<any>(`${apiURL}`, form)
  //   .pipe(map(response=> {
  //     console.log('respuesta add menus ', response);
  //     if (response.success) {
  //       console.log('sessionService add menus',response);
  //     }
  //     return response;
  //   }));
  // }


}
