import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { environment } from './../../environments/environment';
import { RestApi } from '../interfaces/common/rest-api';
import { catchError, retry, map } from 'rxjs/operators';
@Injectable({
  providedIn: 'root'
})
export class ContactService {
  private url: string = 'contact';
  constructor(private _http: HttpClient) { }

    /**
   * agrega correo para subscripción
   */
    sendMail(form: any) {
      let apiURL = `${environment.backendApiUrl}${this.url}`;
      return this._http.post<any>(`${apiURL}/add`, JSON.stringify(form))
      .pipe(map(response=> {
        console.log('respuesta contactMail subscribe ', response);
        if (response.success) {
          console.log('sessionService contactMail subscribe',response);
        }
        return response;
      }));
    }
}
