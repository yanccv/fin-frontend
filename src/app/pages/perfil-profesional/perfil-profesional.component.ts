import { Component, OnDestroy, OnInit, inject } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ActivatedRoute } from '@angular/router';
import { SnackBarComponent } from '@componentes/common/snack-bar/snack-bar.component';
import { Agenda } from "@interfaces/agenda/agenda";
import { UsuariosService } from '@servicios/usuarios.service';
import { AgendarComponent } from './agendar/agendar.component';
import { PerfilProfesional } from '@interfaces/perfil-profesional/perfil-profesional';
import { SeoService } from 'src/app/servicios/seo.service';
import { isBrowser, safeLocalStorage } from '@utils/platform';

@Component({
  selector: 'app-perfil-profesional',
  templateUrl: './perfil-profesional.component.html',
  styleUrls: ['./perfil-profesional.component.scss']
})
export class PerfilProfesionalComponent implements OnInit, OnDestroy {
  private _usuariosService = inject(UsuariosService);
  private _route = inject(ActivatedRoute);
  private _snackBar = inject(MatSnackBar);
  private _dialog = inject(MatDialog);
  private seoService = inject(SeoService);

  public id = 0;
  public perfilProfesional!: PerfilProfesional;
  constructor() {
    if (isBrowser()) window.scrollTo(0, 0);
  }

  ngOnInit(): void {
    this.id = Number(this._route.snapshot.paramMap.get('id'));
    this._usuariosService.searchPerfilProfesional(this.id).subscribe( (data) => {
      if (data.success) {
        this._usuariosService.setSharedPerfilProfesional(data.data );
        this.perfilProfesional = data.data as PerfilProfesional;
        // Actualizar meta tags después de cargar el perfil
        this.seoService.updateMetaTags({
          title: `Perfil Profesional: ${this.perfilProfesional.nombres} ${this.perfilProfesional.apellidos}`,
          description: this.perfilProfesional.soy || 'Conoce el perfil profesional de nuestros expertos y sus servicios.',
          image: this.perfilProfesional.foto || 'assets/images/default-profile.svg',
          type: 'profile',
          slug: `perfil-profesional/${this.id}`
        });
      }
    })

  }

  openSnackBar(message: string[] | undefined, classcss: string) {
    this._snackBar.openFromComponent(SnackBarComponent, {
      duration: 5000,
      data: message,
      panelClass: [classcss],
    });
  }

  agendar() {
    const dialogRef = this._dialog.open(AgendarComponent, {
      width: '750px',
      data: { idusuario: JSON.parse(safeLocalStorage.getItem('userInfo')!).id} as Agenda
    });
    dialogRef.afterClosed().subscribe(() => {
    });
  }

  ngOnDestroy() {
    this.perfilProfesional = null!;
  }
}
