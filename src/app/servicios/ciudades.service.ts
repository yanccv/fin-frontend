import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from './../../environments/environment';
import { RestApi } from '../interfaces/common/rest-api';
import { catchError } from 'rxjs/operators';
import { handleError } from '@utils/error-handler';

@Injectable({
  providedIn: 'root'
})
export class CiudadesService {
  private _http = inject(HttpClient);


  private url = 'ciudades/';

  list(id: number | null = null ): Observable<RestApi> {
    console.log('id in service ciudades ', id);
    const apiURL = `${environment.backendApiUrl}${this.url}list` + (id == null ? '' : `/` +(id == 0 ? `0` : id));
    console.log(apiURL);

    return this._http.get<RestApi>(apiURL)
    .pipe(
      catchError(handleError)
    );
  }


}
