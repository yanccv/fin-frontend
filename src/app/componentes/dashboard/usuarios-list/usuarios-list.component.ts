import { AfterViewInit, Component, ViewChild, inject } from '@angular/core';

import { MatPaginator, PageEvent } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';

import { MatDialog } from '@angular/material/dialog';

import { Usuario } from '@interfaces/usuario/usuario';
import { UsuariosService } from '@servicios/usuarios.service';
import { SnackBarComponent } from '../../common/snack-bar/snack-bar.component';
import { MatSnackBar } from '@angular/material/snack-bar';
import { DialogDeleteComponent } from '@componentes/common/dialog-delete/dialog-delete.component';
import { FormBuilder, FormGroup } from '@angular/forms';
import { PerfilComponent } from '../perfil/perfil.component';
import { RestApi } from '@interfaces/common/rest-api';

@Component({
  selector: 'app-usuarios-list',
  templateUrl: './usuarios-list.component.html',
  styleUrls: ['./usuarios-list.component.scss']
})
export class UsuariosListComponent implements AfterViewInit {
  private _usuariosService = inject(UsuariosService);
  private _snackBar = inject(MatSnackBar);
  private _matDialog = inject(MatDialog);
  private _formBuilder = inject(FormBuilder);

  displayedColumns: string[] = ['id','Nombres','Apellidos', 'Correo', 'Telefono',  'actionxs'];
  public listUsers!: Usuario[];
  public usuariosInfo = new MatTableDataSource<Usuario>();
  public pageEvent!: PageEvent;
  public searchForm!: FormGroup;
  public totalRows!: number;
  @ViewChild(MatPaginator) paginator: MatPaginator = {} as MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  constructor() {
    this.createForm();
  }

  ngAfterViewInit(): void {
  }

  createForm() {
    this.searchForm = this._formBuilder.group({
      dni: false,
      nombres: false,
      apellidos: false,
      correo: false,
      page: 0,
      numRows: 10,
      searchFrase: '',
    });
  }

  searchPage($event: PageEvent) {
    if ($event) {
      if ($event.previousPageIndex !== $event.pageIndex) {
        this.searchForm.get('page')!.setValue($event.pageIndex) ;
        this.searchForm.get('numRows')!.setValue($event.pageSize);
        this.search();
      }
    }
  }



  search(page = null) {

    this.searchForm.get('numRows')!.setValue(this.paginator.pageSize);
    if (page !== null) {
      this.searchForm.get('page')!.setValue(page);
    }
    this._usuariosService
    .searchUsers(this.searchForm.value)
    .subscribe( (res: RestApi) => {
      if (res.success) {
        this.listUsers = res.data as Usuario[];
        this.totalRows = Number(res.total);
        this.usuariosInfo = new MatTableDataSource(this.listUsers);
      } else {
        this.openSnackBar(res.message, 'snack-bar-error');
      }
    })
  }

  editUser(row: Usuario) {
    const dialogRef = this._matDialog.open(PerfilComponent, {
        width: '750px',
        data: row as Usuario
      });
      dialogRef.afterClosed().subscribe(res => {
        this.search();
        console.log('Retorno ',res);
      });
  }

  newUser() {
    const dialogRef = this._matDialog.open(PerfilComponent, {
        width: '750px',
        data: {} as Usuario
      });
      dialogRef.afterClosed().subscribe(res => {
        this.search();
        console.log('Retorno ',res);
      });
  }


  deleteUser(row: Usuario) {
    const dialogRef = this._matDialog.open(DialogDeleteComponent, {
      width: '350px',
      data: {
        title: 'Confirmación',
        question: `¿Desea eliminar el usuario ${row.nombres} ${row.apellidos}?`,
        no: 'No',
        yes: 'Sí'
      }
    });
    dialogRef.afterClosed().subscribe(res => {
      if (res === true) {
        this._usuariosService.deleteUser(row.id).subscribe((resp) => {
          if (resp.success) {
            this.openSnackBar(resp.message ?? ['Usuario eliminado'], 'snack-bar-done');
            this.search();
          } else {
            this.openSnackBar(resp.message ?? ['No se pudo eliminar el usuario'], 'snack-bar-error');
          }
        });
      }
    });
  }

  editPerfiles(_row:Record<string, unknown> ) {

  }

  applyFilter(event:Event){
    const filterValue = (event.target as HTMLInputElement).value;
    this.usuariosInfo.filter= filterValue.trim().toLowerCase();
    if (this.usuariosInfo.paginator) {
      this.usuariosInfo.paginator.firstPage();
    }
  }


  rows() {
    return this.usuariosInfo.data.length;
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
