import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of, forkJoin } from 'rxjs';
import { map, catchError } from 'rxjs/operators';
import { environment } from './../../environments/environment';
import { RestApi } from '../interfaces/common/rest-api';
import { AuthService } from './auth.service';
import { MenusService } from './menus.service';
import { Menu } from '@interfaces/menu/menu';
import { Perfil } from '@interfaces/perfil/perfil';
import { safeLocalStorage } from '@utils/platform';

export interface RbacContext {
  perfiles: Perfil[];
  admin: boolean;
  permisos: Record<number, Record<string, boolean>>;
}

interface RbacCache {
  token: string;
  context: RbacContext;
  menu: Menu[];
}

@Injectable({
  providedIn: 'root'
})
export class RbacService {
  private _http = inject(HttpClient);
  private _authService = inject(AuthService);
  private _menusService = inject(MenusService);

  private url = 'permisos/';
  private cacheKey = 'rbac';

  private context: RbacContext | null = null;
  private contextToken = '';
  private menu: Menu[] = [];

  load(): Observable<RbacContext | null> {
    if (!this._authService.loggedInUserValue) {
      return of(null);
    }

    const token = safeLocalStorage.getItem('token');
    if (!token) {
      return of(null);
    }

    if (this.context && this.contextToken === token) {
      return of(this.context);
    }

    const cached = this.fromCache(token);
    if (cached) {
      this.context = cached.context;
      this.contextToken = token;
      this.menu = cached.menu;
      return of(cached.context);
    }

    const permisos = this._http.get<RestApi>(`${environment.backendApiUrl}${this.url}me`);
    const menuList = this._menusService.list();

    return forkJoin([permisos, menuList]).pipe(
      map(([permResp, menuResp]) => {
        if (!permResp.success) {
          return null;
        }
        const ctx = permResp.data as RbacContext;
        const flatMenu = (menuResp.data as Menu[]) || [];
        this.context = ctx;
        this.contextToken = token;
        this.menu = flatMenu;
        this.saveCache(token, ctx, flatMenu);
        return ctx;
      }),
      catchError(() => of(null))
    );
  }

  isAdmin(): boolean {
    return !!this.context?.admin;
  }

  can(menuIdOrLink: number | string, action: string): boolean {
    const menuId = typeof menuIdOrLink === 'number' ? menuIdOrLink : this.menuIdByLink(menuIdOrLink);
    if (menuId == null) {
      return false;
    }
    return !!this.context?.permisos?.[menuId]?.[action];
  }

  getMenu(): Menu[] {
    return this.menu;
  }

  getPerfiles(): Perfil[] {
    return this.context?.perfiles ?? [];
  }

  clear() {
    this.context = null;
    this.contextToken = '';
    this.menu = [];
    safeLocalStorage.removeItem(this.cacheKey);
  }

  private menuIdByLink(link: string): number | undefined {
    const item = this.menu.find((m) => m.link === link);
    return item ? item.id : undefined;
  }

  private fromCache(token: string | null): RbacCache | null {
    if (!token) {
      return null;
    }
    try {
      const raw = safeLocalStorage.getItem(this.cacheKey);
      if (!raw) {
        return null;
      }
      const cache = JSON.parse(raw) as RbacCache;
      return cache.token === token ? cache : null;
    } catch {
      return null;
    }
  }

  private saveCache(token: string | null, context: RbacContext, menu: Menu[]) {
    if (!token) {
      return;
    }
    const cache: RbacCache = { token, context, menu };
    try {
      safeLocalStorage.setItem(this.cacheKey, JSON.stringify(cache));
    } catch {
      // almacenamiento no disponible: solo cache en memoria
    }
  }
}