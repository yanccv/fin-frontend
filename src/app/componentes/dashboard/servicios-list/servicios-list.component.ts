import { Component, OnInit, ViewChild, inject } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { MatPaginator, PageEvent } from '@angular/material/paginator';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { SnackBarComponent } from '../../common/snack-bar/snack-bar.component';
import { DialogDeleteComponent } from '@componentes/common/dialog-delete/dialog-delete.component';
import { Servicio } from '@interfaces/servicio/servicio';
import { ServiciosService } from '@servicios/servicios.service';
import { RestApi } from '@interfaces/common/rest-api';
import { ServiciosComponent } from '../servicios/servicios.component';


@Component({
  selector: 'app-servicios-list',
  templateUrl: './servicios-list.component.html',
})
export class ServiciosListComponent implements OnInit {
    private _formBuilder = inject(FormBuilder);
    private _serviciosService = inject(ServiciosService);
    private _snackBar = inject(MatSnackBar);
    private _dialog = inject(MatDialog);


    public searchForm!: FormGroup;
    displayedColumns: string[] = ['id','Servicio', 'Status', 'actionxs'];
    public listService!:Servicio[];
    public listServiceSource = new MatTableDataSource<Servicio>();
    public pageEvent!: PageEvent;
    public totalRows!: number;
    public nRows = 25;
    @ViewChild(MatPaginator) paginator: MatPaginator = {} as MatPaginator;
    @ViewChild(MatSort) sort!: MatSort;

  ngOnInit(): void {
        this._serviciosService.listall().subscribe( (data) => {
          this.listService = data.data as Servicio[];
          this.listServiceSource = new MatTableDataSource(this.listService as Servicio[]) ;
          this.listServiceSource.paginator = this.paginator;
          this.listServiceSource.sort = this.sort;
        })
        this.createForm();
  }

  addService() {
    const dialogRef = this._dialog.open(ServiciosComponent, { width: '350px' });
    dialogRef.afterClosed().subscribe(res => {
      if (typeof res === 'object') {
        this.listService.push(res.data);
        this.sortList();
        this.listServiceSource.data = this.listService;
      }
    });
  }

  /**
   * Ordena la lista de tipos de publicidad por estatus y luego por tipo de publicidad.
   */
  sortList() {
    this.listService.sort(function (a, b) {
    const estatusA = Number(a.estatus); // Convierte a número
    const estatusB = Number(b.estatus); // Convierte a número
    if (estatusA !== estatusB) {
        return estatusB - estatusA; // Ordena numéricamente (0, 1, etc.)
    }
    // Si los 'estatus' son iguales, entonces compara por 'tpublicidad'
    return a.servicio.localeCompare(b.servicio); // Ordena alfabéticamente
    })
  }

  editService(row: Servicio) {
    const dialogRef = this._dialog.open(ServiciosComponent, {
      data: row,
      width: '350px',
    });
    dialogRef.afterClosed().subscribe(res => {
      if (typeof res === 'object') {
        const index = this.listService.findIndex(service => service.id === res.data.id);
        if (index !== -1) {
            console.log('Antes de Actualizar', this.listService);
            this.listService[index] = res.data;
            console.log({'resData': res.data, 'listService': this.listService[index], 'fulllistService': this.listService});
            this.sortList();
            this.listServiceSource.data = this.listService;
          }
        }
      });
  }

  searchService($event: PageEvent) {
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
    this._serviciosService
    .search(this.searchForm.value)
    .subscribe( (res: RestApi) => {
      if (res.success) {
        this.listService = res.data as Servicio[];
        this.totalRows = Number(res.total);
        this.listServiceSource = new MatTableDataSource(this.listService);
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


  deleteService(id: number) {
    const dialogRef = this._dialog.open(DialogDeleteComponent, {
      width: '350px',
    });
    dialogRef.afterClosed().subscribe(res => {
      if (typeof res !== 'undefined' && res === true) {
        this._serviciosService.delete(id).subscribe( (res) => {
          if (res.success) {
            this.openSnackBar(res.message, 'snack-bar-done');
            const itemDelete = this.listService.findIndex(service => service.id === id);
            this.listService[itemDelete].estatus = 0;
            this.sortList();
            this.listServiceSource.data = this.listService;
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
