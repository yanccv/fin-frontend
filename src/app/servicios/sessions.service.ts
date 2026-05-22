import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { catchError, map } from 'rxjs/operators';
import { BehaviorSubject, Observable } from 'rxjs';
import { environment } from './../../environments/environment';
import { RestApi } from '../interfaces/common/rest-api';
import { PublishSession } from '../interfaces/session/publish-session';
import { handleError } from '@utils/error-handler';
@Injectable({
  providedIn: 'root'
})
export class SessionsService {
  private _http = inject(HttpClient);


  private publishSessionSubject = new BehaviorSubject<PublishSession[]>([]);
  publishSession$ = this.publishSessionSubject.asObservable();

  private url = 'session/';

  updatePrice(form:Record<string, unknown>) {
    const apiURL = `${environment.backendApiUrl}${this.url}updateprice`;
    return this._http.put<RestApi>(`${apiURL}`, form)
    .pipe(map(response=> {
      console.log('respuesta sessionService updatePrice ', response);

      if (response.success) {
        console.log('sessionService price update',response);
      }
      return response;
    }));
  }

  getSessions(ids:string, paid = 0) {
    const apiURL = `${environment.backendApiUrl}${this.url}sessions`;
    return this._http.post<RestApi>(`${apiURL}`, JSON.stringify({"ids": ids, "paid": paid}))
    .pipe(map(response=> {
      console.log('respuesta sessionService geSessions ', response);

      if (response.success) {
        console.log('sessionService price geSessions',response);
      }
      return response;
    }));
  }

  publish(id = null): Observable<RestApi> {
    console.log('id in service ', id);
    // let apiURL = `${this.url}list` + (id == 0 ? `/0` : '');
    const apiURL = `${environment.backendApiUrl}${this.url}publish` + (id == null ? '' : `/` +(id == 0 ? `0` : id));
    return this._http.get<RestApi>(apiURL)
    .pipe(
      catchError(handleError)
    );
  }

  details(id = 0): Observable<RestApi> {
    console.log('id in service ', id);
    // let apiURL = `${this.url}list` + (id == 0 ? `/0` : '');
    const apiURL = `${environment.backendApiUrl}${this.url}details` + (id === 0 ? '' : `/` +(id == 0 ? `0` : id));
    return this._http.get<RestApi>(apiURL)
    .pipe(
      catchError(handleError)
    );
  }


}
