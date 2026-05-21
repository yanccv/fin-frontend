import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
//import { BehaviorSubject, Observable } from 'rxjs';
import { environment } from './../../environments/environment';
import { Usuario } from '../interfaces/usuario/usuario';
import { RestApi } from '../interfaces/common/rest-api';
import { BehaviorSubject, Observable, throwError } from 'rxjs';
import { catchError, retry, map } from 'rxjs/operators';
import { AuthService } from './auth.service';
import { PerfilProfesional } from '../interfaces/perfil-profesional/perfil-profesional';

@Injectable({
  providedIn: 'root'
})
export class UsuariosService {
  private dataPerfilProfesional = new BehaviorSubject<any>(null);
  private url: string = 'usuarios/';
  private urlPerfilProfesional: string = 'usuarios/';
  constructor(private _http: HttpClient, private _auth: AuthService) {
  }

  updatePerfil(form) {
    let apiURL = `${environment.backendApiUrl}${this.url}update`;
    return this._http.put<any>(`${apiURL}`, JSON.stringify(form))
      .pipe(map(response=> {
        if (response.success) {
          localStorage.setItem('token', response.token);
          localStorage.setItem('userInfo', JSON.stringify(response.data[0]));
          this._auth.setToken(response.token, response.data[0]);
          console.log('usuariosService update',response);
        }
        return response;
      }));
  }

  list() {
    let apiURL = `${environment.backendApiUrl}${this.url}list`;
    return this._http.get<RestApi>(apiURL)
    .pipe(
      catchError(this.handleError)
    );
  }

  searchUsers(form) {
    let apiURL = `${environment.backendApiUrl}${this.url}searchUsers`;
    return this._http.get<RestApi>(
      apiURL,
      {
        params: {
          dni: form.dni,
          nombres: form.nombres,
          apellidos: form.apellidos,
          correo: form.correo,
          searchPhrase: form.searchFrase,
          page: form.page + 1,
          numRows: form.numRows
        }
      }
    )
    .pipe(
      catchError(this.handleError)
    );
  }

  add(form) {
    let apiURL = `${environment.backendApiUrl}${this.url}add`;
    return this._http.post<any>(`${apiURL}`, JSON.stringify(form))
    .pipe(map(response=> {
      if (response.success) {
        localStorage.setItem('token', response.token);
        localStorage.setItem('userInfo', JSON.stringify(response.data[0]));
        this._auth.setToken(response.token, response.data[0]);
      }
      return response;
    }));
  }

  addInDashboard(form) {
    let apiURL = `${environment.backendApiUrl}${this.url}add`;
    return this._http.post<any>(`${apiURL}`, JSON.stringify(form))
    .pipe(map(response=> {
      return response;
    }));
  }

  searchEmail(email = null): Observable<any> {
    console.log('email in Service Usuarios ', email);
    let apiURL = `${environment.backendApiUrl}${this.url}searchEmail` + (email == null ? '' : `/` +(email == 0 ? `0` : email));
    console.log(apiURL);
    return this._http.get<RestApi>(apiURL)
    .pipe(
      catchError(this.handleError)
    );
  }

  searchUserName(userName = null): Observable<any> {
    console.log('username in Service Usuarios ', userName);
    let apiURL = `${environment.backendApiUrl}${this.url}searchUser` + (userName == null ? '' : `/` +(userName == 0 ? `0` : userName));
    console.log(apiURL);
    return this._http.get<RestApi>(apiURL)
    .pipe(
      catchError(this.handleError)
    );
  }

  changePass(form) {
    let apiURL = `${environment.backendApiUrl}${this.url}updatepass`;
    return this._http.put<any>(`${apiURL}`, JSON.stringify(form))
      .pipe(map(response=> {
        if (response.success) {
          console.log('usuariosService changePass', response);
        }
        return response;
      }));

  }

  /**
   * Methodos para el perfil profesional
   */

  addFormacion(form) {
    console.log('formulario add formacion',form);

    let apiURL = `${environment.backendApiUrl}${this.url}addFormacion`;
    return this._http.post<any>(`${apiURL}`, JSON.stringify(form))
    .pipe(map(response=> {
      if (response.success) {
        console.log('Formacion Agregada');
      }
      return response;
    }));
  }

  deleteFormacion(id) {
    let apiURL = `${environment.backendApiUrl}${this.url}deleteformacion` + (id == null ? '' : `/` +(id == 0 ? `0` : id));
    return this._http.delete<any>(`${apiURL}`)
    .pipe(map(response=> {
      if (response.success) {
        console.log('Formacion Eliminada');
      }
      return response;
    }));
  }

  addExperiencias(form) {
    let apiURL = `${environment.backendApiUrl}${this.url}addExperiencia`;
    return this._http.post<any>(`${apiURL}`, form)
    .pipe(map(response=> {
      if (response.success) {
        console.log('Experiencia Laboral Agregada');
      }
      return response;
    }));
  }

  deleteExperiencia(id) {
    let apiURL = `${environment.backendApiUrl}${this.url}deleteExperiencia` + (id == null ? '' : `/` +(id == 0 ? `0` : id));
    return this._http.delete<any>(`${apiURL}`)
    .pipe(map(response=> {
      if (response.success) {
        console.log('Experiencia Laboral Eliminada');
      }
      return response;
    }));
  }

  searchPerfilProfesional(id): Observable<any> {
    console.log('username in Service Usuarios ', id);
    let apiURL = `${environment.backendApiUrl}${this.url}perfilProfesional` + (id == null ? '' : `/` +(id == 0 ? `0` : id));
    console.log(apiURL);
    return this._http.get<RestApi>(apiURL)
    .pipe(
      catchError(this.handleError)
    );
  }

  savePerfilProfesional(form) {
    let apiURL = `${environment.backendApiUrl}${this.url}savePerfilProfesional`;
    return this._http.post<any>(`${apiURL}`, form)
    .pipe(map(response=> {
      if (response.success) {
        console.log('Perfil Profesional Service reponse true');
      }
      return response;
    }));
  }

  setSharedPerfilProfesional(data: any) {
    this.dataPerfilProfesional.next(data);
  }

  getSharedPerfilProfesional(): Observable<PerfilProfesional> {
    return this.dataPerfilProfesional;
  }

  getUsersByAasesoria(id) {
    let apiURL = `${environment.backendApiUrl}${this.url}getUserByArea/${id}`;
    return this._http.get<RestApi>(apiURL)
    .pipe(
      catchError(this.handleError)
    );
  }

  getAllAsesores() {
    let apiURL = `${environment.backendApiUrl}${this.url}getAsesores`;
    return this._http.get<RestApi>(apiURL)
    .pipe(
      catchError(this.handleError)
    );
  }

  private handleError(error: HttpErrorResponse) {
    if (error.status === 0) {
      // A client-side or network error occurred. Handle it accordingly.
      console.error('An error occurred:', error.error);
    } else {
      // The backend returned an unsuccessful response code.
      // The response body may contain clues as to what went wrong.
      console.error(
        `Backend returned code ${error.status}, ` +
        `body was: ${error.error}`);
    }
    // Return an observable with a user-facing error message.
    return throwError(() => 
      'Something bad happened; please try again later.');
  }
}
