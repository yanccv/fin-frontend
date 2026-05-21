import { AfterViewInit, Component, ViewChild } from '@angular/core';

import { MatPaginator, PageEvent } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';

import { MatDialog } from '@angular/material/dialog';

import { Usuario } from '@interfaces/usuario/usuario';
import { UsuariosService } from '@servicios/usuarios.service';
import { SnackBarComponent } from '../../common/snack-bar/snack-bar.component';
import { MatSnackBar } from '@angular/material/snack-bar';
// import { PerfilComponent } from '../perfil/perfil.component';
import { UntypedFormBuilder, UntypedFormGroup } from '@angular/forms';
import { PerfilComponent } from '../perfil/perfil.component';

@Component({
  selector: 'app-usuarios-list',
  templateUrl: './usuarios-list.component.html',
  styleUrls: ['./usuarios-list.component.scss']
})
export class UsuariosListComponent implements AfterViewInit {
  displayedColumns: string[] = ['id','Nombres','Apellidos', 'Correo', 'Telefono',  'actionxs'];
  public listUsers!: Usuario[];
  public usuariosInfo: MatTableDataSource<Usuario> = new MatTableDataSource();
  public pageEvent!: PageEvent;
  public searchForm!: UntypedFormGroup;
  public totalRows!: number;
  @ViewChild(MatPaginator) paginator: MatPaginator = {} as MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  constructor(
    private _usuariosService: UsuariosService,
    private _snackBar: MatSnackBar,
    private _matDialog: MatDialog,
    private _formBuilder: UntypedFormBuilder
  ) {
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

  searchPage($event: any) {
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
    .subscribe( (res: any) => {
      if (res.success) {
        this.listUsers = res.data as Usuario[];
        this.totalRows = Number(res.total);
        this.usuariosInfo = new MatTableDataSource(this.listUsers);
      } else {
        this.openSnackBar(res.message, 'error');
      }
    })
  }

  editUser(row: Usuario) {
    const dialogRef = this._matDialog.open(PerfilComponent, {
        width: '750px',
        data: <Usuario> row
      });
      dialogRef.afterClosed().subscribe(res => {
        this.search();
        console.log('Retorno ',res);
      });
  }

  newUser() {
    const dialogRef = this._matDialog.open(PerfilComponent, {
        width: '750px',
        data: <Usuario> {}
      });
      dialogRef.afterClosed().subscribe(res => {
        this.search();
        console.log('Retorno ',res);
      });
  }


  editPerfiles(row:any ) {

  }

  applyFilter(event:any){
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
  openSnackBar(message: Array<Object>, classcss: string) {
    this._snackBar.openFromComponent(SnackBarComponent, {
        duration: 5000,
        data: message,
        panelClass: [classcss],
    });
  }

}
