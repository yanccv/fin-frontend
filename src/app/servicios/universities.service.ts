import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import {}  from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { environment } from './../../environments/environment';
import { RestApi } from '../interfaces/common/rest-api';
import { handleError } from '@utils/error-handler';


@Injectable({
  providedIn: 'root'
})
export class UniversitiesService {
  private _http = inject(HttpClient);


  private url = 'university/';

  saveUniversity(form: unknown) {
    const apiURL = `${environment.backendApiUrl}${this.url}update`;
    return this._http.put<RestApi>(`${apiURL}`, form)
      .pipe(
        map(response => {
          if (response.success) {
            console.log('saveUniversity', response);
          }
          return response;
        }),
        catchError(handleError)
      );
  }


}
