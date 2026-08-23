import { Injectable, inject } from '@angular/core';
import { CanActivate, ActivatedRouteSnapshot, RouterStateSnapshot, UrlTree, Router } from '@angular/router';
import { Observable, of } from 'rxjs';
import { map } from 'rxjs/operators';
import { RbacService } from '../servicios/rbac.service';
import { AuthService } from '../servicios/auth.service';

export interface PermisoRouteData {
  menuId?: number;
  link?: string;
  action: string;
}

@Injectable({ providedIn: 'root' })
export class PermisosGuard implements CanActivate {
  private _rbac = inject(RbacService);
  private _auth = inject(AuthService);
  private _router = inject(Router);

  canActivate(route: ActivatedRouteSnapshot, _state: RouterStateSnapshot): Observable<boolean | UrlTree> {
    if (!this._auth.loggedInUserValue) {
      return of(this._router.parseUrl('/login'));
    }

    const data = (route.data?.['permiso'] || {}) as PermisoRouteData;

    return this._rbac.load().pipe(
      map((ctx) => {
        if (!ctx) {
          return false;
        }

        if (this._rbac.isAdmin()) {
          return true;
        }

        const can = data.menuId != null
          ? this._rbac.can(data.menuId, data.action)
          : (data.link != null ? this._rbac.can(data.link, data.action) : false);

        if (can) {
          return true;
        }

        return this._router.parseUrl('/dashboard/home');
      })
    );
  }
}