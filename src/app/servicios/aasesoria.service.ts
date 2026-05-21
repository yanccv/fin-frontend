import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { RestApi } from '@interfaces/common/rest-api';
import { Observable, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class AasesoriaService {
  private url : string = 'aasesoria/';
  constructor(private _http : HttpClient) {}

  listall(): Observable < RestApi > {
      let apiURL = `${environment.backendApiUrl}${this.url}listall`;
      return this._http.get<RestApi>(apiURL).pipe(catchError(this.handleError));
  }

  list(): Observable < RestApi > {

      let apiURL = `${environment.backendApiUrl}${this.url}list`;
      console.log('apiUrl aasesoria', apiURL);
      return this._http.get<RestApi>(apiURL).pipe(catchError(this.handleError));
  }

  // list(id = null, filter = 0): Observable < RestApi > {
  //     console.log('id in service Area de Asesoria ', id, 'filtro:', filter);
  //     const user = (id == null ? '' : '&user='+id);
  //     const filtro = filter == 0 ? '' : '&filter=1'
  //     console.log('user:',user, 'filtro:', filtro);

  //     let apiURL = `${environment.backendApiUrl}${this.url}list?${user}${filtro}`;
  //     console.log('apiUrl aasesoria', apiURL, 'user:',user, 'filtro:', filtro);

  //     return this._http.get<RestApi>(apiURL).pipe(catchError(this.handleError));
  // }

  add(form: any) {
    let apiURL = `${environment.backendApiUrl}${this.url}add`;
    return this._http.post<any>(`${apiURL}`, form).pipe(map(response => {
        console.log('respuesta add Area de Asesoria ', response);
        if (response.success) {
            console.log('Asesoria add', response);
        }
        return response;
    }));
  }

  save(form: any, type: string) {
    let apiURL = type === 'Nueva' ? `${environment.backendApiUrl}${this.url}add` : `${environment.backendApiUrl}${this.url}edit`;
    return this._http.post<any>(`${apiURL}`, JSON.stringify(form))
    .pipe(map(response=> {
      console.log('respuesta add asesoria ', response);
      if (response.success) {
        console.log('sessionService add asesoria',response);
      }
      return response;
    }));
  }

  remove(id: number) {
    let apiURL = `${environment.backendApiUrl}${this.url}delete/${id}`;
    return this._http.delete<any>(`${apiURL}`)
    .pipe(map(response=> {
      console.log('respuesta remove perfiles ', response);
      if (response.success) {
        console.log('sessionService remove perfiles',response);
      }
      return response;
    }));
  }


  private handleError(error : HttpErrorResponse) {
    if (error.status === 0) { // A client-side or network error occurred. Handle it accordingly.
        console.error('An error occurred:', error.error);
    } else {
        // The backend returned an unsuccessful response code.
        // The response body may contain clues as to what went wrong.
        console.error(`Backend returned code ${error.status}, ` + `body was: ${error.error}`);
    }
    // Return an observable with a user-facing error message.
    return throwError(() => 'Something bad happened; please try again later.');
}
}
