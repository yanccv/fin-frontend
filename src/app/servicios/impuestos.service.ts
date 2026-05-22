import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';

import { Observable } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { environment } from 'src/environments/environment';
import { RestApi } from '../interfaces/common/rest-api';
import { handleError } from '@utils/error-handler';

@Injectable({
  providedIn: 'root'
})
export class ImpuestosService {
  private _http = inject(HttpClient);

  private url = 'impuestos/';

  list(): Observable<RestApi> {
    const apiURL = `${environment.backendApiUrl}${this.url}list`;
    return this._http.get<RestApi>(apiURL)
    .pipe(
      catchError(handleError)
    );
  }

  add(form: unknown) {
    const apiURL = `${environment.backendApiUrl}${this.url}add`;
    return this._http.post<RestApi>(`${apiURL}`, form)
    .pipe(map(response=> {
      console.log('respuesta save impuesto ', response);
      if (response.success) {
        console.log('sessionService save impuesto',response);
      }
      return response;
    }));
  }


}
