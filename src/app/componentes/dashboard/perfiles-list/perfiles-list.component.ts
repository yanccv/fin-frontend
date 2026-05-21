import { Component, OnInit, ViewChild } from '@angular/core';

import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { MatDialog } from '@angular/material/dialog';
import { Perfil } from '@interfaces/perfil/perfil';
import { DialogDeleteComponent } from '../../common/dialog-delete/dialog-delete.component';
// import { Observable } from 'rxjs';
import { PerfilesService } from '@servicios/perfiles.service';
import { PerfilesEditComponent } from '../perfiles-edit/perfiles-edit.component';
import { MatSnackBar } from '@angular/material/snack-bar';
import { SnackBarComponent } from '../../common/snack-bar/snack-bar.component';
import { ViewMenusComponent } from '../view-menus/view-menus.component';
// import { TreeMenuComponent } from '../tree-menu/tree-menu.component';
declare var bootstrap: any;
@Component({
  selector: 'app-perfiles',
  templateUrl: './perfiles-list.component.html',
})
export class PerfilesListComponent implements OnInit {
  displayedColumns: string[] = ['id', 'perfil','actionmd'];
  public perfilesInfo!: MatTableDataSource<Perfil>;
  public perfiles: Perfil[] = [];

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  constructor(
    private _perfilesService: PerfilesService,
    public _dialog: MatDialog,
    private _snackBar: MatSnackBar
  ) {
    this._perfilesService.list().subscribe( (data) => {
      this.perfiles = data.data as Perfil[];
      this.perfilesInfo = new MatTableDataSource(this.perfiles as Perfil[]) ;
      this.perfilesInfo.paginator = this.paginator;
      this.perfilesInfo.sort = this.sort;
    })
  }

  ngOnInit(): void {
  }

  addPerfil() {
    const dialogRef = this._dialog.open(PerfilesEditComponent, {
      width: '750px',
      data: <Perfil> {}
    });
    dialogRef.afterClosed().subscribe(res => {
      if (typeof res === 'object') {
        this.perfiles.push(res.data);
        this.perfilesInfo.data = this.perfiles;
      }
      console.log('Respuesta del Cierre Perfiles', res);
    });
  }

  editPerfil(row: any) {
    const dialogRef = this._dialog.open(PerfilesEditComponent, {
      width: '750px',
      data: <Perfil> row
    });
    dialogRef.afterClosed().subscribe(res => {
      if (typeof res === 'object') {
        let iObject = this.perfilesInfo.data.findIndex ( ( obj => obj. id == res.data.id ) ) ;
        this.perfiles[iObject].perfil = res.data.perfil;
        this.perfiles[iObject].estatus = res.data.estatus;
        this.perfilesInfo.data = this.perfiles;
      }
    });
  }

  deletePerfil(id: number) {
    const dialogRef = this._dialog.open(DialogDeleteComponent, {
      width: '350px',
    });
    dialogRef.afterClosed().subscribe(res => {
      if (typeof res !== 'undefined' && res === true) {
        this._perfilesService.remove(id).subscribe( (res) => {
          if (res.success) {
            this.openSnackBar(res.message, 'done');
            this.perfiles = this.perfiles.filter(perfil => perfil.id !== id);
            this.perfilesInfo.data = this.perfiles;
            // this.listPermisos = res.data.filter(permiso => typeof permiso !== 'undefined') as Permiso[];
          } else {
            this.openSnackBar(res.message, 'error');
          }
        });
      }
    });
  }

  viewMenus(id: number) {
    const dialogRef = this._dialog.open(ViewMenusComponent, {
      width: '750px',
      height: '650px',
      data: <Number> id
    });
    dialogRef.afterClosed().subscribe(res => {
      if (typeof res === 'object') {
        let iObject = this.perfilesInfo.data.findIndex ( ( obj => obj. id == res.data.id ) ) ;
        this.perfiles[iObject].perfil = res.data.perfil;
        this.perfilesInfo.data = this.perfiles;
      }
    });
  }

  /**
   * @param message array con los mensajes que se quieren mostrar
   * @param classcss info|error
   */
  openSnackBar(message: Array<Object>, classcss: string) {
    this._snackBar.openFromComponent(SnackBarComponent, {
      duration: 5000,
      data: message,
      panelClass: [classcss],
    });
  }

}
