import { Component, OnDestroy, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ActivatedRoute } from '@angular/router';
import { SnackBarComponent } from '@componentes/common/snack-bar/snack-bar.component';
import { Agenda } from "@interfaces/agenda/agenda";
import { UsuariosService } from '@servicios/usuarios.service';
import { AgendarComponent } from './agendar/agendar.component';
import { PerfilProfesional } from '@interfaces/perfil-profesional/perfil-profesional';
import { SeoService } from 'src/app/servicios/seo.service';

@Component({
  selector: 'app-perfil-profesional',
  templateUrl: './perfil-profesional.component.html',
  styleUrls: ['./perfil-profesional.component.scss']
})
export class PerfilProfesionalComponent implements OnInit, OnDestroy {
  public id: number = 0;
  public perfilProfesional!: PerfilProfesional;
  constructor(
    private _usuariosService: UsuariosService,
    private _route: ActivatedRoute,
    private _snackBar: MatSnackBar,
    private _dialog: MatDialog,
    private seoService: SeoService,
  ) {
    window.scrollTo(0, 0);
  }

  ngOnInit(): void {
    this.id = Number(this._route.snapshot.paramMap.get('id'));
    this._usuariosService.searchPerfilProfesional(this.id).subscribe( (data) => {
      if (data.success) {
        this._usuariosService.setSharedPerfilProfesional(data.data );
        this.perfilProfesional = data.data as PerfilProfesional;
        // Actualizar meta tags después de cargar el perfil
        this.seoService.updateMetaTags(
          `Perfil Profesional: ${this.perfilProfesional.nombres} ${this.perfilProfesional.apellidos}`,
          this.perfilProfesional.soy || 'Conoce el perfil profesional de nuestros expertos y sus servicios.',
          this.perfilProfesional.foto || 'assets/images/default-profile.png' // Usar foto de perfil o una por defecto
        );
      }
    })

  }

  openSnackBar(message: Array<Object>, classcss: string) {
    this._snackBar.openFromComponent(SnackBarComponent, {
      duration: 5000,
      data: message,
      panelClass: [classcss],
    });
  }

  agendar() {
    const dialogRef = this._dialog.open(AgendarComponent, {
      width: '750px',
      data: <Agenda> { idusuario: JSON.parse(localStorage.getItem('userInfo')!).id}
    });
    dialogRef.afterClosed().subscribe((res: Agenda[]) => {
      // if (typeof res !== 'undefined') {
      //   this.data = = res;
      // }
    });
  }

  ngOnDestroy() {
    this.perfilProfesional = {} as any;
    // this.perfilProfesional = {};
    // this.perfilProfesional.unsubscribe()
  }
}
