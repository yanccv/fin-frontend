import { Component, OnInit, inject, OnDestroy } from '@angular/core';
import { Usuario } from 'src/app/interfaces/usuario/usuario';
import { AuthService } from '@servicios/auth.service';
import { Router } from '@angular/router';
import { MenusService } from '@servicios/menus.service';
import { RbacService } from '@servicios/rbac.service';
import { UsuariosService } from '@servicios/usuarios.service';
import { MenuParent } from '@interfaces/menu/menu';
import { SnackBarComponent } from '@componentes/common/snack-bar/snack-bar.component';
import { MatSnackBar } from '@angular/material/snack-bar';
import { environment } from 'src/environments/environment';
import { RestApi } from '@interfaces/common/data-response';
import { safeLocalStorage } from '@utils/platform';
import { Subscription } from 'rxjs';


@Component({
  selector: 'app-navbar-dashboard',
  templateUrl: './navbar-dashboard.component.html',
  styleUrls: ['./navbar-dashboard.component.scss']
})
export class NavbarComponent implements OnInit, OnDestroy {
  private _authService = inject(AuthService);
  private _router = inject(Router);
  private _rbac = inject(RbacService);
  private _menuService = inject(MenusService);
  private _usuariosService = inject(UsuariosService);
  private _snackBar = inject(MatSnackBar);
  private _photoSub?: Subscription;


  public userInfo: Usuario;
  public listMenu: MenuParent[] = [];
  public picturePreview: string = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100' viewBox='0 0 24 24' fill='%23999'%3E%3Cpath d='M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z'/%3E%3C/svg%3E`;
  constructor() {
    try {
      this.userInfo = JSON.parse(safeLocalStorage.getItem('userInfo')!);
    } catch {
      this.userInfo = null as unknown as Usuario;
    }

    // Consumir menú cacheado del RbacService (cargado por el guard)
    const cachedMenu = this._rbac.getMenu();
    if (cachedMenu && cachedMenu.length > 0) {
      this.listMenu = cachedMenu as unknown as MenuParent[];
    } else {
      // Fallback: obtener menú desde el servicio si no hay caché aún
      if (this.userInfo?.id) {
        this._menuService.listByUser(this._authService.getUserId()).subscribe( (res:RestApi) => {
          if (res.success) {
            this.listMenu = res.data as MenuParent[];
          }
        });
      }
    }

    if (this.userInfo?.foto) {
      this.picturePreview = `${environment.backendApiUrl}${this.userInfo.foto}`;
    }
    this._photoSub = this._usuariosService.photoUrl$.subscribe((foto) => {
      if (foto) {
        this.picturePreview = `${environment.backendApiUrl}${foto}`;
      }
    });
  }

  ngOnInit(): void {
  }
  ngOnDestroy(): void {
    this._photoSub?.unsubscribe();
  }
  logout() {
    this._authService.logoutUser();
    this._rbac.clear();
    this._router.navigate(['/login']);
  }

  /**
   * @param message array con los mensajes que se quieren mostrar
   * @param classcss info|error
   */
  openSnackBar(message: string[] | undefined, classcss: string) {
    this._snackBar.openFromComponent(SnackBarComponent, {
      duration: 5000,
      data: message,
      panelClass: [classcss],
    });
  }

}
