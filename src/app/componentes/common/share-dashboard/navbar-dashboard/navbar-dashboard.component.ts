import { Component, OnInit, inject } from '@angular/core';
import { Usuario } from 'src/app/interfaces/usuario/usuario';
import { AuthService } from '@servicios/auth.service';
import { Router } from '@angular/router';
import { MenusService } from '@servicios/menus.service';
import { MenuParent } from '@interfaces/menu/menu';
import { SnackBarComponent } from '@componentes/common/snack-bar/snack-bar.component';
import { MatSnackBar } from '@angular/material/snack-bar';
import { environment } from 'src/environments/environment';
import { RestApi } from '@interfaces/common/data-response';


@Component({
  selector: 'app-navbar-dashboard',
  templateUrl: './navbar-dashboard.component.html',
  styleUrls: ['./navbar-dashboard.component.scss']
})
export class NavbarComponent implements OnInit {
  private _authService = inject(AuthService);
  private _router = inject(Router);
  private _menuService = inject(MenusService);
  private _snackBar = inject(MatSnackBar);


  public userInfo: Usuario = JSON.parse(localStorage.getItem('userInfo')!);
  public listMenu: MenuParent[] = [];
  public picturePreview = "https://image.shutterstock.com/image-vector/man-icon-vector-600w-1040084344.jpg";
  constructor() {
    this._menuService.listByUser(this._authService.getUserId()).subscribe( (res:RestApi) => {
      if (res.success) {
        this.listMenu = res.data as MenuParent[];
        console.log('Menus:', res.data);
      } else {
        this.openSnackBar(res.message, 'error');
      }
    });
    console.log('valor de userinfo.foto', this.userInfo.foto);

    if (typeof this.userInfo.foto !== 'undefined' && this.userInfo.foto !== null ) {
        this.picturePreview = environment.backendApiUrl + this.userInfo.foto;
    }
  }

  ngOnInit(): void {
  }
  logout() {
    this._authService.logoutUser();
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
