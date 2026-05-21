import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import {Injectable} from '@angular/core';
import {RestApi} from '@interfaces/common/rest-api';
import {Observable, throwError} from 'rxjs';
import {catchError, map} from 'rxjs/operators';
import {environment} from 'src/environments/environment';

@Injectable({providedIn: 'root'})
export class AgendaService {

    private url : string = 'agendas/';
    constructor(private _http : HttpClient) {}

    listActiva(id = null): Observable < RestApi > {
        console.log('id in service Agendas ', id);
        let apiURL = `${environment.backendApiUrl}${this.url}listActiva` + (id == null ? '' : `/` + (id == 0 ? `0` : id));
        console.log(apiURL);
        return this._http.get<RestApi>(apiURL).pipe(catchError(this.handleError));
    }


    add(form: any, idUser: number) {
        let apiURL = `${environment.backendApiUrl}${this.url}add/${idUser}`;
        return this._http.post<any>(`${apiURL}`, form).pipe(map(response => {
            console.log('respuesta add agenda ', response);
            if (response.success) {
                console.log('agendaService add Agenda', response);
            }
            return response;
        }));
    }

    saveCita(form: any) {
        let apiURL = `${environment.backendApiUrl}${this.url}saveCita`;
        return this._http.post<any>(`${apiURL}`, form).pipe(map(response => {
            console.log('respuesta save agenda ', response);
            if (response.success) {
                console.log('agendaService add Agenda', response);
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
            console.error(`Backend returned code ${
                error.status
            }, ` + `body was: ${
                error.error
            }`);
        }
        // Return an observable with a user-facing error message.
        return throwError(() => 'Something bad happened; please try again later.');
    }
}
