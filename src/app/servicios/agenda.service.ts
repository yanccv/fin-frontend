import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import {RestApi} from '@interfaces/common/rest-api';
import {Observable} from 'rxjs';
import {catchError, map} from 'rxjs/operators';
import {environment} from 'src/environments/environment';
import { handleError } from '@utils/error-handler';

@Injectable({providedIn: 'root'})
export class AgendaService {
    private _http = inject(HttpClient);


    private url  = 'agendas/';

    listActiva(id: number | null = null): Observable < RestApi > {
        console.log('id in service Agendas ', id);
        const apiURL = `${environment.backendApiUrl}${this.url}listActiva` + (id == null ? '' : `/` + (id == 0 ? `0` : id));
        console.log(apiURL);
        return this._http.get<RestApi>(apiURL).pipe(catchError(handleError));
    }


    add(form: unknown, idUser: number) {
        const apiURL = `${environment.backendApiUrl}${this.url}add/${idUser}`;
        return this._http.post<RestApi>(`${apiURL}`, form).pipe(map(response => {
            console.log('respuesta add agenda ', response);
            if (response.success) {
                console.log('agendaService add Agenda', response);
            }
            return response;
        }));
    }

    saveCita(form: unknown) {
        const apiURL = `${environment.backendApiUrl}${this.url}saveCita`;
        return this._http.post<RestApi>(`${apiURL}`, form).pipe(map(response => {
            console.log('respuesta save agenda ', response);
            if (response.success) {
                console.log('agendaService add Agenda', response);
            }
            return response;
        }));
    }


}
