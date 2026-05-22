import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from './../../environments/environment';
import { RestApi } from '../interfaces/common/rest-api';
import { catchError, map } from 'rxjs/operators';
import { handleError } from '@utils/error-handler';
@Injectable({
  providedIn: 'root'
})
export class ContactService {
  private _http = inject(HttpClient);

  private url = 'contact';

    /**
   * agrega correo para subscripción
   */
    sendMail(form: unknown) {
      const apiURL = `${environment.backendApiUrl}${this.url}`;
      return this._http.post<RestApi>(`${apiURL}/add`, form)
      .pipe(
        map(response => {
          console.log('respuesta contactMail subscribe ', response);
          if (response.success) {
            console.log('sessionService contactMail subscribe',response);
          }
          return response;
        }),
        catchError(handleError)
      );
    }


}
