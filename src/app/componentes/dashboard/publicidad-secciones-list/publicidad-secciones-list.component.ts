import { Component, OnInit, ViewChild, inject } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { MatPaginator, PageEvent } from '@angular/material/paginator';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { PublicidadSeccion } from '@interfaces/publicity/publicidad-seccion';
import { PublicidadSeccionesService } from '@servicios/publicidad-seccion.service';
import { RestApi } from '@interfaces/common/rest-api';
import { PublicidadSeccionesComponent } from '../publicidad-secciones/publicidad-secciones.component';
import { SnackBarComponent } from '@componentes/common/snack-bar/snack-bar.component';
import { DialogDeleteComponent } from '@componentes/common/dialog-delete/dialog-delete.component';

@Component({
  selector: 'app-publicidad-secciones-list',
  templateUrl: './publicidad-secciones-list.component.html',
})
export class PublicidadSeccionesListComponent implements OnInit {
    private _formBuilder = inject(FormBuilder);
    private _publicidadSeccionService = inject(PublicidadSeccionesService);
    private _snackBar = inject(MatSnackBar);
    private _dialog = inject(MatDialog);


    public searchForm!: FormGroup;
    displayedColumns: string[] = ['id','Seccion', 'Pagina', 'Status', 'actionxs'];
    public listSeccion!:PublicidadSeccion[];
    public listSeccionSource = new MatTableDataSource<PublicidadSeccion>();
    public pageEvent!: PageEvent;
    public totalRows!: number;
    public nRows = 25;
    @ViewChild(MatPaginator) paginator: MatPaginator = {} as MatPaginator;
    @ViewChild(MatSort) sort!: MatSort;

  ngOnInit(): void {
        this._publicidadSeccionService.listall().subscribe( (data) => {
          this.listSeccion = data.data as PublicidadSeccion[];
          this.listSeccionSource = new MatTableDataSource(this.listSeccion as PublicidadSeccion[]) ;
          this.listSeccionSource.paginator = this.paginator;
          this.listSeccionSource.sort = this.sort;
        })
        this.createForm();
  }

  addSeccion() {
      const dialogRef = this._dialog.open(PublicidadSeccionesComponent, { width: '350px' });
      dialogRef.afterClosed().subscribe(res => {
        if (typeof res === 'object') {
          this.listSeccion.push(res.data);
          this.sortList();
          this.listSeccionSource.data = this.listSeccion;
        }
      });
    }

  /**
   * Ordena la lista de tipos de publicidad por estatus y luego por tipo de publicidad.
   */
  sortList() {
    this.listSeccion.sort(function (a, b) {
    const estatusA = Number(a.estatus); // Convierte a número
    const estatusB = Number(b.estatus); // Convierte a número
    if (estatusA !== estatusB) {
        return estatusB - estatusA; // Ordena numéricamente (0, 1, etc.)
    }
    // Si los 'estatus' son iguales, entonces compara por 'tpublicidad'
    return a.seccion.localeCompare(b.seccion); // Ordena alfabéticamente
    })
  }

  editSeccion(row: PublicidadSeccion) {
    const dialogRef = this._dialog.open(PublicidadSeccionesComponent, {
      data: row,
      width: '350px',
    });
    dialogRef.afterClosed().subscribe(res => {
      if (typeof res === 'object') {
        const index = this.listSeccion.findIndex(seccion => seccion.id === res.data.id);
        if (index !== -1) {
          console.log('Antes de Actualizar', this.listSeccion);
          this.listSeccion[index] = res.data;
          console.log({'resData': res.data, 'listSeccions': this.listSeccion[index], 'fulllistSeccion': this.listSeccion});
          this.sortList();
          this.listSeccionSource.data = this.listSeccion;
        }
      }
    });
  }

  searchSeccion($event: PageEvent) {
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
    this._publicidadSeccionService
    .search(this.searchForm.value)
    .subscribe( (res: RestApi) => {
      if (res.success) {
        this.listSeccion = res.data as PublicidadSeccion[];
        this.totalRows = Number(res.total);
        this.listSeccionSource = new MatTableDataSource(this.listSeccion);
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


  deleteSeccion(id: number) {
    const dialogRef = this._dialog.open(DialogDeleteComponent, {
      width: '350px',
    });
    dialogRef.afterClosed().subscribe(res => {
      if (typeof res !== 'undefined' && res === true) {
        this._publicidadSeccionService.delete(id).subscribe( (res) => {
          if (res.success) {
            this.openSnackBar(res.message, 'snack-bar-done');
            const itemDelete = this.listSeccion.findIndex(seccion => seccion.id === id);
            this.listSeccion[itemDelete].estatus = 0;
            this.sortList();
            this.listSeccionSource.data = this.listSeccion;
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
