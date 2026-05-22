import { Component, OnInit, ViewChild, inject } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { MatPaginator, PageEvent } from '@angular/material/paginator';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { Profesion } from '@interfaces/profesion/profesion';
import { ProfesionesService } from '@servicios/profesiones.service';
import { RestApi } from '@interfaces/common/rest-api';
import { SnackBarComponent } from '../../common/snack-bar/snack-bar.component';
import { ProfesionesEditComponent } from '../profesiones-edit/profesiones-edit.component';
import { DialogDeleteComponent } from '@componentes/common/dialog-delete/dialog-delete.component';

@Component({
  selector: 'app-profesiones-list',
  templateUrl: './profesiones-list.component.html',
})
export class ProfesionesListComponent implements OnInit {
  private _formBuilder = inject(FormBuilder);
  private _profesionesService = inject(ProfesionesService);
  private _snackBar = inject(MatSnackBar);
  private _dialog = inject(MatDialog);


  public searchForm!: FormGroup;
  displayedColumns: string[] = ['id','Profesion','Siglas', 'Status', 'actionxs'];
  public listProfesiones!:Profesion[];
  public listProfesionesSource = new MatTableDataSource<Profesion>();
  public pageEvent!: PageEvent;
  public totalRows!: number;
  public nRows = 25;
  @ViewChild(MatPaginator) paginator: MatPaginator = {} as MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  constructor() {
    this._profesionesService.listall().subscribe( (data) => {
      this.listProfesiones = data.data as Profesion[];
      this.listProfesionesSource = new MatTableDataSource(this.listProfesiones as Profesion[]) ;
      this.listProfesionesSource.paginator = this.paginator;
      this.listProfesionesSource.sort = this.sort;
    })
    this.createForm();
  }

  ngOnInit(): void {
  }

  createForm() {
    this.searchForm = this._formBuilder.group({
      page: 0,
      numRows: this.nRows,
      searchFrase: '',
    });
  }

  deleteProfesion(id: number) {
    const dialogRef = this._dialog.open(DialogDeleteComponent, {
      width: '350px',
    });
    dialogRef.afterClosed().subscribe(res => {
      if (typeof res !== 'undefined' && res === true) {
        this._profesionesService.delete(id).subscribe( (res) => {
          if (res.success) {
            this.openSnackBar(res.message, 'snack-bar-done');
            this.listProfesiones = this.listProfesiones.filter(profesion => profesion.id !== id);
            this.listProfesionesSource.data = this.listProfesiones;
          } else {
            this.openSnackBar(res.message, 'snack-bar-error');
          }
        });
      }
    });
  }

  editProfesion(row: Profesion) {
    const dialogRef = this._dialog.open(ProfesionesEditComponent, {
        data: row as Profesion
      });
      dialogRef.afterClosed().subscribe(res => {
        if (typeof res === 'object') {
          console.log({'retorno': res});

          const iObject = this.listProfesionesSource.data.findIndex ( ( obj => obj. id == res.data.id ) ) ;
          this.listProfesiones[iObject].profesion = res.data.profesion;
          this.listProfesiones[iObject].estatus = res.data.estatus;
          this.listProfesiones[iObject].sigla = res.data.sigla;
          this.sortList();
          this.listProfesionesSource.data = this.listProfesiones;
        }
        console.log('Retorno ',res);
      });
  }

  addProfesion() {
    const dialogRef = this._dialog.open(ProfesionesEditComponent, {});
    dialogRef.afterClosed().subscribe(res => {
      if (typeof res === 'object') {
        this.listProfesiones.push(res.data);
        this.sortList();
        this.listProfesionesSource.data = this.listProfesiones;
      }
    });

  }

  sortList() {
    this.listProfesiones.sort(function (a, b) {
      if (a.profesion > b.profesion) {
        return 1;
      }
      if (a.profesion < b.profesion) {
        return -1;
      }
      return 0;
    })
  }

  searchPage($event: PageEvent) {
    console.log($event);

    if ($event) {
      if ($event.previousPageIndex !== $event.pageIndex) {
        this.searchForm.get('page')!.setValue($event.pageIndex) ;
        this.searchForm.get('numRows')!.setValue($event.pageSize);
        this.search();
      }
    }

  }

  search(page = null) {
    if (page !== null) {
        this.searchForm.get('numRows')!.setValue(this.paginator.pageSize);
        this.searchForm.get('page')!.setValue(page);
    }
    this._profesionesService
    .search(this.searchForm.value)
    .subscribe( (res: RestApi) => {
      if (res.success) {
        this.listProfesiones = res.data as Profesion[];
        this.totalRows = Number(res.total);
        this.listProfesionesSource = new MatTableDataSource(this.listProfesiones);
        if (page === 0) {
            this.paginator.firstPage();
        }
      } else {
        this.openSnackBar(res.message, 'snack-bar-error');
      }
    })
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
