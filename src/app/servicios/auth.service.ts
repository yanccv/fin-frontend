import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { environment } from './../../environments/environment';
import { User } from '../interfaces/user/user';
import { Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { Usuario } from '@interfaces/usuario/usuario';


@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private url: string = 'usuarios/';
  private loggedUserSubject: BehaviorSubject<boolean>;
  public loggedInUser: Observable<any>;
  public getLoggedUser: boolean;
  constructor(private _http: HttpClient, private _route: Router) {
    // ,private dialogRef: MatDialog
    this.getLoggedUser = localStorage.getItem('token') ? true : false;
    this.loggedUserSubject = new BehaviorSubject(this.getLoggedUser);
    this.loggedInUser = this.loggedUserSubject.asObservable();
  }

  signIn(email: string, password: string, captcha: string) {
    let apiURL = `${environment.backendApiUrl}${this.url}login`;
    return this._http.post<any>(`${apiURL}`, { email, password, captcha })
      .pipe(map(response=> {
        if (response.success) {
          this.setToken(response.token, response.data[0]);
        }
        return response;
      }));
  }

  setToken(token: string, userInfo: Usuario) {
    localStorage.setItem('token', token);
    localStorage.setItem('userInfo', JSON.stringify(userInfo));
    this.loggedUserSubject.next(true);
    this.getLoggedUser = true;
  }

  logoutUser() {
    // this.dialogRef.closeAll();
    localStorage.removeItem('token');
    localStorage.removeItem('userInfo');
    this.loggedUserSubject.next(false);
    this._route.navigateByUrl("/login")
    // this._route.r
    console.log('Desconectado');

  }
  /**
   * Obtener el id del usuario
   * @returns valor entero
   */
  getUserId() {
    if (this.getLoggedUser === false) {
      this.logoutUser();
    }
    return JSON.parse(localStorage.getItem('userInfo')!).id;
  }

  public get loggedInUserValue(){
      return this.loggedUserSubject.value;
  }

}
