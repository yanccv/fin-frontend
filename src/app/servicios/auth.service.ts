import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { environment } from './../../environments/environment';
import { Router } from '@angular/router';
import { Usuario } from '@interfaces/usuario/usuario';
import { handleError } from '@utils/error-handler';
import { safeLocalStorage } from '@utils/platform';


@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private _http = inject(HttpClient);
  private _route = inject(Router);


  private url = 'usuarios/';
  private loggedUserSubject: BehaviorSubject<boolean>;
  public loggedInUser: Observable<boolean>;
  public getLoggedUser: boolean;
  constructor() {
    // ,private dialogRef: MatDialog
    this.getLoggedUser = safeLocalStorage.getItem('token') ? true : false;
    this.loggedUserSubject = new BehaviorSubject(this.getLoggedUser);
    this.loggedInUser = this.loggedUserSubject.asObservable();
  }

  signIn(email: string, password: string, captcha: string) {
    const apiURL = `${environment.backendApiUrl}${this.url}login`;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return this._http.post<any>(`${apiURL}`, { email, password, captcha })
      .pipe(
        map(response => {
          if (response.success) {
            this.setToken(response.token, response.data[0]);
          }
          return response;
        }),
        catchError(handleError)
      );
  }

  setToken(token: string, userInfo: Usuario) {
    safeLocalStorage.setItem('token', token);
    safeLocalStorage.setItem('userInfo', JSON.stringify(userInfo));
    this.loggedUserSubject.next(true);
    this.getLoggedUser = true;
  }

  logoutUser() {
    safeLocalStorage.removeItem('token');
    safeLocalStorage.removeItem('userInfo');
    this.loggedUserSubject.next(false);
    this._route.navigateByUrl("/login")
    console.log('Desconectado');
  }
  /**
   * Obtener el id del usuario
   * @returns valor entero
   */
  getUserId(): number {
    if (this.getLoggedUser === false) {
      this.logoutUser();
    }
    return this.getUserIdSafe();
  }

  private getUserIdSafe(): number {
    try {
      const info = safeLocalStorage.getItem('userInfo');
      return info ? JSON.parse(info).id : 0;
    } catch {
      return 0;
    }
  }

  getUserInfo(): Record<string, unknown> | null {
    try {
      const info = safeLocalStorage.getItem('userInfo');
      return info ? JSON.parse(info) : null;
    } catch {
      return null;
    }
  }

  public get loggedInUserValue(){
      return this.loggedUserSubject.value;
  }

}
