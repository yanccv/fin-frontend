import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from './../../environments/environment';
import { RestApi } from '../interfaces/common/rest-api';
import { BehaviorSubject, Observable } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { AuthService } from './auth.service';
import { PerfilProfesional } from '@interfaces/perfil-profesional/perfil-profesional';
import { handleError } from '@utils/error-handler';
import { safeLocalStorage } from '@utils/platform';


@Injectable({
  providedIn: 'root'
})
export class UsuariosService {
  private _http = inject(HttpClient);
  private _auth = inject(AuthService);

  private dataPerfilProfesional = new BehaviorSubject<PerfilProfesional | null>(null);
  private photoUrlSubject = new BehaviorSubject<string>('');
  photoUrl$ = this.photoUrlSubject.asObservable();
  private url = 'usuarios/';
  private urlPerfilProfesional = 'usuarios/';

  updatePhoto(fotoPath: string) {
    this.photoUrlSubject.next(fotoPath);
  }

  updatePerfil(form: unknown) {
    const apiURL = `${environment.backendApiUrl}${this.url}update`;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return this._http.put<any>(`${apiURL}`, form)
      .pipe(map(response=> {
        if (response.success) {
          if (response.token) {
            const userData = Array.isArray(response.data) ? response.data[0] : response.data;
            safeLocalStorage.setItem('userInfo', JSON.stringify(userData));
            this._auth.setToken(response.token, userData);
          }
          console.log('usuariosService update',response);
        }
        return response;
      }));
  }

  addInDashboard(form: unknown) {
    const apiURL = `${environment.backendApiUrl}${this.url}add`;
    return this._http.post<RestApi>(`${apiURL}`, form)
    .pipe(map(response=> {
      return response;
    }));
  }

  searchUsers(form: { dni: string; nombres: string; apellidos: string; correo: string; searchFrase: string; page: number; numRows: number }) {
    const apiURL = `${environment.backendApiUrl}${this.url}searchUsers`;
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
      catchError(handleError)
    );
  }

  getAllAsesores() {
    const apiURL = `${environment.backendApiUrl}${this.url}getAsesores`;
    return this._http.get<RestApi>(apiURL)
    .pipe(
      catchError(handleError)
    );
  }

  add(form: unknown) {
    const apiURL = `${environment.backendApiUrl}${this.url}add`;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return this._http.post<any>(`${apiURL}`, form)
    .pipe(map(response=> {
      if (response.success) {
        const userData = Array.isArray(response.data) ? response.data[0] : response.data;
        safeLocalStorage.setItem('userInfo', JSON.stringify(userData));
      }
      return response;
    }));
  }

  changePass(form: unknown) {
    const apiURL = `${environment.backendApiUrl}${this.url}updatepass`;
    return this._http.put<RestApi>(`${apiURL}`, form)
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

  addFormacion(form: unknown) {
    console.log('formulario add formacion',form);

    const apiURL = `${environment.backendApiUrl}${this.url}addFormacion`;
    return this._http.post<RestApi>(`${apiURL}`, form)
    .pipe(map(response=> {
      if (response.success) {
        console.log('Formacion Agregada');
      }
      return response;
    }));
  }

  deleteFormacion(id: number) {
    const apiURL = `${environment.backendApiUrl}${this.url}deleteformacion` + (id == null ? '' : `/` +(id == 0 ? `0` : id));
    return this._http.delete<RestApi>(`${apiURL}`)
    .pipe(map(response=> {
      if (response.success) {
        console.log('Formacion Eliminada');
      }
      return response;
    }));
  }


  addExperiencias(form: unknown) {
    const apiURL = `${environment.backendApiUrl}${this.url}addExperiencia`;
    return this._http.post<RestApi>(`${apiURL}`, form)
    .pipe(map(response=> {
      if (response.success) {
        console.log('Experiencia Laboral Agregada');
      }
      return response;
    }));
  }

  deleteExperiencia(id: number) {
    const apiURL = `${environment.backendApiUrl}${this.url}deleteExperiencia` + (id == null ? '' : `/` +(id == 0 ? `0` : id));
    return this._http.delete<RestApi>(`${apiURL}`)
    .pipe(map(response=> {
      if (response.success) {
        console.log('Experiencia Laboral Eliminada');
      }
      return response;
    }));
  }

  searchPerfilProfesional(id: number): Observable<RestApi> {
    console.log('username in Service Usuarios ', id);
    const apiURL = `${environment.backendApiUrl}${this.url}perfilProfesional` + (id == null ? '' : `/` +(id == 0 ? `0` : id));
    console.log(apiURL);
    return this._http.get<RestApi>(apiURL)
    .pipe(
      catchError(handleError)
    );
  }

  savePerfilProfesional(form: unknown) {
    const apiURL = `${environment.backendApiUrl}${this.url}savePerfilProfesional`;
    return this._http.post<RestApi>(`${apiURL}`, form)
    .pipe(map(response=> {
      if (response.success) {
        console.log('Perfil Profesional Service reponse true');
      }
      return response;
    }));
  }

  setSharedPerfilProfesional(data: PerfilProfesional) {
    this.dataPerfilProfesional.next(data);
  }

  getSharedPerfilProfesional(): Observable<PerfilProfesional | null> {
    return this.dataPerfilProfesional;
  }

  getUsersByAasesoria(id: number) {
    const apiURL = `${environment.backendApiUrl}${this.url}getUserByArea/${id}`;
    return this._http.get<RestApi>(apiURL)
    .pipe(
      catchError(handleError)
    );
  }

  deleteUser(id: number) {
    const apiURL = `${environment.backendApiUrl}${this.url}delete/${id}`;
    return this._http.delete<RestApi>(apiURL).pipe(catchError(handleError));
  }


}
