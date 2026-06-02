import { Component, DestroyRef, OnInit, ViewChild, inject } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { MatPaginator, PageEvent } from '@angular/material/paginator';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { SnackBarComponent } from '../../common/snack-bar/snack-bar.component';
import { DialogDeleteComponent } from '@componentes/common/dialog-delete/dialog-delete.component';
import { PublicidadService } from '@servicios/publicidad.service';
import { Publicidad } from '@interfaces/publicity/publicidad';
import { PublicidadComponent } from '../publicidad/publicidad.component';
import { ActivatedRoute } from '@angular/router';
import { RestApi } from '@interfaces/common/rest-api';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-publicidad-list',
  templateUrl: './publicidad-list.component.html',
})
export class PublicidadListComponent implements OnInit {
  private _formBuilder = inject(FormBuilder);
  private _publicidadService = inject(PublicidadService);
  private _snackBar = inject(MatSnackBar);
  private _dialog = inject(MatDialog);
  private _route = inject(ActivatedRoute);


  public searchForm!: FormGroup;
  displayedColumns: string[] = ['id', 'Titulo', 'SubTitulo', 'Tipo', 'Registro', 'Activo', 'Status', 'actionxs'];
  public listPublicidad!:Publicidad[];
  public listPublicidadSource = new MatTableDataSource<Publicidad>();
  public pageEvent!: PageEvent;
  public totalRows!: number;
  public nRows = 25;
  public typeList = 'my';
  @ViewChild(MatPaginator) paginator: MatPaginator = {} as MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  private destroyRef = inject(DestroyRef);

  ngOnInit(): void {
    this._route.url.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(segments => {
        // segments es un array de UrlSegment. El path es el primer segmento.
        const path = segments[0]?.path;
        // path será 'publicity-list' o 'my-publicity' (sin la barra inicial '/')
        if (path === 'publicity-list') {
            this.typeList = 'all';
        }
        console.log('Path actual (sin query params):', path, ' - Tipo de lista:', this.typeList);
    });
    this._publicidadService.listall(this.typeList).subscribe( (data) => {
              this.listPublicidad = data.data as Publicidad[];
              this.listPublicidadSource = new MatTableDataSource(this.listPublicidad as Publicidad[]) ;
              this.listPublicidadSource.paginator = this.paginator;
              this.listPublicidadSource.sort = this.sort;
            })
            this.createForm();
  }

  addPublicidad() {
        const dialogRef = this._dialog.open(PublicidadComponent, { width: '490px' });
        dialogRef.afterClosed().subscribe(res => {
          if (res?.length > 0) {
            this.listPublicidad.push(...res);
            this.sortList();
            this.listPublicidadSource.data = this.listPublicidad;
          }
        });
      }

    /**
     * Ordena la lista de tipos de publicidad por estatus y luego por tipo de publicidad.
     */
    sortList() {
      this.listPublicidad.sort(function (a, b) {
      const estatusA = Number(a.estatus); // Convierte a número
      const estatusB = Number(b.estatus); // Convierte a número
      if (estatusA !== estatusB) {
          return estatusB - estatusA; // Ordena numéricamente (0, 1, etc.)
      }
      // Si los 'estatus' son iguales, entonces compara por 'tpublicidad'
      return a.id - b.id; // Ordena alfabéticamente
      })
    }

    editSeccion(row: Publicidad) {
      const tp = row.idppublicidad?.descripcion?.includes('Clasificado') ? 'Clasificado' : 'Banner';
      const dialogRef = this._dialog.open(PublicidadComponent, {
        data: {... row, typePublicity: tp},
        width: '490px',
      });
      dialogRef.afterClosed().subscribe(res => {
          if (res?.length > 0) {
            const index = this.listPublicidad.findIndex(seccion => seccion.id === res[0].id);
            if (index !== -1) {
              this.listPublicidad[index] = res[0];
              this.sortList();
              this.listPublicidadSource.data = this.listPublicidad;
            }
          }
        if (res && typeof res === 'object' && !Array.isArray(res)) {
          const index = this.listPublicidad.findIndex(seccion => seccion.id === res.data.id);
          if (index !== -1) {
            this.listPublicidad[index] = res.data;
            this.sortList();
            this.listPublicidadSource.data = this.listPublicidad;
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
      this._publicidadService
      .search(this.searchForm.value)
      .subscribe( (res: RestApi) => {
        if (res.success) {
          this.listPublicidad = res.data as Publicidad[];
          this.totalRows = Number(res.total);
          this.listPublicidadSource = new MatTableDataSource(this.listPublicidad);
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
          this._publicidadService.delete(id).subscribe( (res) => {
            if (res.success) {
              this.openSnackBar(res.message, 'snack-bar-done');
              const itemDelete = this.listPublicidad.findIndex(seccion => seccion.id === id);
              this.listPublicidad[itemDelete].estatus = 0;
              this.sortList();
              this.listPublicidadSource.data = this.listPublicidad;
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
