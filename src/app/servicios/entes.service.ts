import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { catchError, map } from 'rxjs/operators';
// import { Observable } from 'rxjs/Rx';
import { Observable } from 'rxjs';
import { environment } from './../../environments/environment';
import { RestApi } from '../interfaces/common/rest-api';
import { handleError } from '@utils/error-handler';

@Injectable({
  providedIn: 'root'
})
export class EntesService {
  private _http = inject(HttpClient);


  private url = 'entes/';

  list(): Observable<RestApi> {
    // let apiURL = `${this.url}list` + (id == 0 ? `/0` : '');
    const apiURL = `${environment.backendApiUrl}${this.url}list`;
    console.log(apiURL);

    return this._http.get<RestApi>(apiURL)
    .pipe(
      catchError(handleError)
    );
  }

  get(id: number) {
    const apiURL = `${environment.backendApiUrl}${this.url}get` + (id == null ? '' : `/` +(id == 0 ? `0` : id));
    console.log(apiURL);

    return this._http.get<RestApi>(apiURL)
    .pipe(
      catchError(handleError)
    );
  }

  add(form: unknown) {
    const apiURL = `${environment.backendApiUrl}${this.url}add`;
    return this._http.post<RestApi>(`${apiURL}`, form)
    .pipe(map(response=> {
      console.log('respuesta save ente ', response);
      if (response.success) {
        console.log('sessionService save ente',response);
      }
      return response;
    }));
  }



}
