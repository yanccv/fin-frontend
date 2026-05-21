import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { environment } from './../../environments/environment';
import { RestApi } from '../interfaces/common/rest-api';
import { catchError, retry, map } from 'rxjs/operators';


@Injectable({
  providedIn: 'root'
})
export class SuscripcionesService {
  private url: string = 'suscripciones';
  constructor(private _http: HttpClient) { }

  /**
   * agrega correo para subscripción
   */
  registerMail(form: any) {
    let apiURL = `${environment.backendApiUrl}${this.url}`;
    return this._http.post<any>(`${apiURL}/add`, JSON.stringify(form))
    .pipe(map(response=> {
      console.log('respuesta registerMail subscribe ', response);
      if (response.success) {
        console.log('sessionService registerMail subscribe',response);
      }
      return response;
    }));
  }
}
