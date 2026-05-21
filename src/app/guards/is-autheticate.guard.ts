import { Injectable } from '@angular/core';
import { CanLoad, Router, UrlTree } from '@angular/router';
import { Observable } from 'rxjs';
import { AuthService } from '@servicios/auth.service';
import { map } from 'rxjs/operators';


@Injectable({
  providedIn: 'root'
})
export class IsAutheticateGuard implements CanLoad {
  constructor(private _authService: AuthService, private _router: Router) {}
  canLoad(): Observable<boolean | UrlTree> {
    return this._authService.loggedInUser.pipe(
      map((isAuthenticate) => isAuthenticate || this._router.createUrlTree(['/login']))
    );
  }
}
