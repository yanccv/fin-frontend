import { Component, OnInit, ViewChild, inject } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { MatPaginator, PageEvent } from '@angular/material/paginator';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { SnackBarComponent } from '../../common/snack-bar/snack-bar.component';
// import { PublicidadTipoService } from '@servicios/publicidad-tipo.service';
// import { PublicidadTipo } from '@interfaces/publicity/publicidad-tipo';
import { DialogDeleteComponent } from '@componentes/common/dialog-delete/dialog-delete.component';
// import { PublicidadTipoComponent } from '../publicidad-tipo/publicidad-tipo.component';
import { PublicidadPrecioService } from '@servicios/publicidad-precio.service';
import { PublicidadPrecio } from '@interfaces/publicity/publicidad-precio';
import { PublicidadPrecioComponent } from '../publicidad-precio/publicidad-precio.component';
import { RestApi } from '@interfaces/common/rest-api';

@Component({
  selector: 'app-publicidad-precio-list',
  templateUrl: './publicidad-precio-list.component.html',
})
export class PublicidadPrecioListComponent implements OnInit {
  private _formBuilder = inject(FormBuilder);
  private _publicidadPrecioService = inject(PublicidadPrecioService);
  private _snackBar = inject(MatSnackBar);
  private _dialog = inject(MatDialog);


  public searchForm!: FormGroup;
  displayedColumns: string[] = ['id', 'Dias', 'Tipo', 'Seccion', 'Monto', 'Status', 'actionxs'];
  public listPublicidadPrice!:PublicidadPrecio[];
  public listPublicidadPriceSource = new MatTableDataSource<PublicidadPrecio>();
  public pageEvent!: PageEvent;
  public totalRows!: number;
  public nRows = 25;
  @ViewChild(MatPaginator) paginator: MatPaginator = {} as MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  ngOnInit(): void {
    this._publicidadPrecioService.listall().subscribe( (data) => {
              this.listPublicidadPrice = data.data as PublicidadPrecio[];
              this.listPublicidadPriceSource = new MatTableDataSource(this.listPublicidadPrice as PublicidadPrecio[]) ;
              this.listPublicidadPriceSource.paginator = this.paginator;
              this.listPublicidadPriceSource.sort = this.sort;
            })
            this.createForm();
  }

  addSeccion() {
        const dialogRef = this._dialog.open(PublicidadPrecioComponent, { width: '350px' });
        dialogRef.afterClosed().subscribe(res => {
          if (typeof res === 'object') {
            this.listPublicidadPrice.push(res.data);
            this.sortList();
            this.listPublicidadPriceSource.data = this.listPublicidadPrice;
          }
        });
      }

    /**
     * Ordena la lista de tipos de publicidad por estatus y luego por tipo de publicidad.
     */
    sortList() {
      this.listPublicidadPrice.sort(function (a, b) {
      const estatusA = Number(a.estatus); // Convierte a número
      const estatusB = Number(b.estatus); // Convierte a número
      if (estatusA !== estatusB) {
          return estatusB - estatusA; // Ordena numéricamente (0, 1, etc.)
      }
      // Si los 'estatus' son iguales, entonces compara por 'tpublicidad'
      return a.dias - b.dias; // Ordena alfabéticamente
      })
    }

    editSeccion(row: PublicidadPrecio) {
      const dialogRef = this._dialog.open(PublicidadPrecioComponent, {
        data: row,
        width: '350px',
      });
      dialogRef.afterClosed().subscribe(res => {
        if (typeof res === 'object') {
          const index = this.listPublicidadPrice.findIndex(seccion => seccion.id === res.data.id);
          if (index !== -1) {
            console.log('Antes de Actualizar', this.listPublicidadPrice);
            this.listPublicidadPrice[index] = res.data;
            console.log({'resData': res.data, 'listPublicidadPrices': this.listPublicidadPrice[index], 'fulllistPublicidadPrice': this.listPublicidadPrice});
            this.sortList();
            this.listPublicidadPriceSource.data = this.listPublicidadPrice;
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
      this._publicidadPrecioService
      .search(this.searchForm.value)
      .subscribe( (res: RestApi) => {
        if (res.success) {
          this.listPublicidadPrice = res.data as PublicidadPrecio[];
          this.totalRows = Number(res.total);
          this.listPublicidadPriceSource = new MatTableDataSource(this.listPublicidadPrice);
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
          this._publicidadPrecioService.delete(id).subscribe( (res) => {
            if (res.success) {
              this.openSnackBar(res.message, 'snack-bar-done');
              const itemDelete = this.listPublicidadPrice.findIndex(seccion => seccion.id === id);
              this.listPublicidadPrice[itemDelete].estatus = 0;
              this.sortList();
              this.listPublicidadPriceSource.data = this.listPublicidadPrice;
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
