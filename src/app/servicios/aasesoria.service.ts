import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { RestApi } from '@interfaces/common/rest-api';
import { Observable } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { environment } from 'src/environments/environment';
import { handleError } from '@utils/error-handler';

@Injectable({
  providedIn: 'root'
})
export class AasesoriaService {
  private _http = inject(HttpClient);

  private url  = 'aasesoria/';

  listall(): Observable < RestApi > {
      const apiURL = `${environment.backendApiUrl}${this.url}listall`;
      return this._http.get<RestApi>(apiURL).pipe(catchError(handleError));
  }

  listAvailable(userId: number): Observable < RestApi > {
    const apiURL = `${environment.backendApiUrl}${this.url}available/${userId}`;
    return this._http.get<RestApi>(apiURL).pipe(catchError(handleError));
  }

  listByUser(userId: number): Observable < RestApi > {
    const apiURL = `${environment.backendApiUrl}${this.url}user/${userId}`;
    return this._http.get<RestApi>(apiURL).pipe(catchError(handleError));
  }

  list(): Observable < RestApi > {

      const apiURL = `${environment.backendApiUrl}${this.url}list`;
      console.log('apiUrl aasesoria', apiURL);
      return this._http.get<RestApi>(apiURL).pipe(catchError(handleError));
  }

  // list(id = null, filter = 0): Observable < RestApi > {
  //     console.log('id in service Area de Asesoria ', id, 'filtro:', filter);
  //     const user = (id == null ? '' : '&user='+id);
  //     const filtro = filter == 0 ? '' : '&filter=1'
  //     console.log('user:',user, 'filtro:', filtro);

  //     let apiURL = `${environment.backendApiUrl}${this.url}list?${user}${filtro}`;
  //     console.log('apiUrl aasesoria', apiURL, 'user:',user, 'filtro:', filtro);

  //     return this._http.get<RestApi>(apiURL).pipe(catchError(handleError));
  // }

  add(form: unknown) {
    const apiURL = `${environment.backendApiUrl}${this.url}add`;
    return this._http.post<RestApi>(`${apiURL}`, form).pipe(map(response => {
        console.log('respuesta add Area de Asesoria ', response);
        if (response.success) {
            console.log('Asesoria add', response);
        }
        return response;
    }));
  }

  save(form: unknown, type: string) {
    const apiURL = type === 'Nueva' ? `${environment.backendApiUrl}${this.url}add` : `${environment.backendApiUrl}${this.url}edit`;
    return this._http.post<RestApi>(`${apiURL}`, form)
    .pipe(map(response=> {
      console.log('respuesta add asesoria ', response);
      if (response.success) {
        console.log('sessionService add asesoria',response);
      }
      return response;
    }));
  }

  remove(id: number) {
    const apiURL = `${environment.backendApiUrl}${this.url}delete/${id}`;
    return this._http.delete<RestApi>(`${apiURL}`)
    .pipe(map(response=> {
      console.log('respuesta remove perfiles ', response);
      if (response.success) {
        console.log('sessionService remove perfiles',response);
      }
      return response;
    }));
  }
}
