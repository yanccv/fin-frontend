import { Component, OnInit, ViewChild, inject, AfterViewInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { MatPaginator, PageEvent } from '@angular/material/paginator';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { SnackBarComponent } from '../../common/snack-bar/snack-bar.component';
import { PublicidadTipoService } from '@servicios/publicidad-tipo.service';
import { PublicidadTipo } from '@interfaces/publicity/publicidad-tipo';
import { DialogDeleteComponent } from '@componentes/common/dialog-delete/dialog-delete.component';
import { RestApi } from '@interfaces/common/rest-api';
import { PublicidadTipoComponent } from '../publicidad-tipo/publicidad-tipo.component';

@Component({
  selector: 'app-publicidad-tipo-list',
  templateUrl: './publicidad-tipo-list.component.html'
})
export class PublicidadTipoListComponent implements OnInit, AfterViewInit {
  private _formBuilder = inject(FormBuilder);
  private _publicidadTipoService = inject(PublicidadTipoService);
  private _snackBar = inject(MatSnackBar);
  private _dialog = inject(MatDialog);


  public searchForm!: FormGroup;
  displayedColumns: string[] = ['id','tpublicidad', 'Servicio', 'maxfiles', 'maxweightmb', 'maxwidth', 'maxheight', 'Status', 'actionxs'];
  public listPublicidadTipo!:PublicidadTipo[];
  public listPublicidadTipoSource = new MatTableDataSource<PublicidadTipo>();
  public pageEvent!: PageEvent;
  public totalRows!: number;
  public nRows = 25;
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  constructor() {
    this.createForm();
  }

  ngOnInit(): void {
    this._publicidadTipoService.listall().subscribe( (data) => {
          this.listPublicidadTipo = data.data as PublicidadTipo[];
          this.listPublicidadTipoSource = new MatTableDataSource(this.listPublicidadTipo as PublicidadTipo[]) ;
          if (this.paginator) {
            this.listPublicidadTipoSource.paginator = this.paginator;
          }
          if (this.sort) {
            this.listPublicidadTipoSource.sort = this.sort;
          }
        })
  }

  ngAfterViewInit(): void {
    this.listPublicidadTipoSource.paginator = this.paginator;
    this.listPublicidadTipoSource.sort = this.sort;
  }

  addTypePublicity() {
    const dialogRef = this._dialog.open(PublicidadTipoComponent, { width: '450px' });
    dialogRef.afterClosed().subscribe(res => {
      if (typeof res === 'object') {
        this.listPublicidadTipo.push(res.data);
        this.sortList();
        this.listPublicidadTipoSource.data = this.listPublicidadTipo;
      }
    });
  }

  /**
   * Ordena la lista de tipos de publicidad por estatus y luego por tipo de publicidad.
   */
  sortList() {
    this.listPublicidadTipo.sort((a, b) => {
    const estatusA = Number(a.estatus); // Convierte a número
    const estatusB = Number(b.estatus); // Convierte a número
    if (estatusA !== estatusB) {
        return estatusB - estatusA; // Ordena numéricamente (0, 1, etc.)
    }
    // Si los 'estatus' son iguales, entonces compara por 'tpublicidad'
    return a.tpublicidad.localeCompare(b.tpublicidad); // Ordena alfabéticamente
    })
  }

  editTypePublicity(row: PublicidadTipo) {
    const dialogRef = this._dialog.open(PublicidadTipoComponent, {
      data: row,
      width: '450px',
    });
    dialogRef.afterClosed().subscribe(res => {
      if (typeof res === 'object') {
        const index = this.listPublicidadTipo.findIndex(publicityType => publicityType.id === res.data.id);
        if (index !== -1) {
          console.log('Antes de Actualizar', this.listPublicidadTipo);
          this.listPublicidadTipo[index] = res.data;
          console.log({resData: res.data, listPublicidadTipo: this.listPublicidadTipo[index], fulllistPublicidadTipo: this.listPublicidadTipo});
          this.sortList();
          this.listPublicidadTipoSource.data = this.listPublicidadTipo;
        }
      }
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
    if (page !== null) {
        this.searchForm.get('numRows')!.setValue(this.paginator.pageSize);
        this.searchForm.get('page')!.setValue(page);
    }
    this._publicidadTipoService
    .search(this.searchForm.value)
    .subscribe( (res: RestApi) => {
      if (res.success) {
        this.listPublicidadTipo = res.data as PublicidadTipo[];
        this.totalRows = Number(res.total);
        this.listPublicidadTipoSource = new MatTableDataSource(this.listPublicidadTipo);
        if (page === 0) {
            this.paginator.firstPage();
        }
      } else {
        this.openSnackBar(res.message, 'snack-bar-error');
      }
    })
  }

  createForm() {
    this.searchForm = this._formBuilder.group({
      page: 0,
      numRows: this.nRows,
      searchFrase: '',
    });
  }


  deleteTypePublicity(id: number) {
    const dialogRef = this._dialog.open(DialogDeleteComponent, {
      width: '350px',
    });
    dialogRef.afterClosed().subscribe(res => {
      if (typeof res !== 'undefined' && res === true) {
        this._publicidadTipoService.delete(id).subscribe( (res) => {
          if (res.success) {
            this.openSnackBar(res.message, 'snack-bar-done');
            const itemDelete = this.listPublicidadTipo.findIndex(publicityType => publicityType.id === id);
            this.listPublicidadTipo[itemDelete].estatus = 0;
            this.sortList();
            this.listPublicidadTipoSource.data = this.listPublicidadTipo;
          } else {
            this.openSnackBar(res.message, 'snack-bar-error');
          }
        });
      }
    });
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
