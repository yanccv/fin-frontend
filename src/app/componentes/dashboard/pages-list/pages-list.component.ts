import { Component, OnInit, ViewChild, inject } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { MatPaginator, PageEvent } from '@angular/material/paginator';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { SnackBarComponent } from '../../common/snack-bar/snack-bar.component';
import { Page } from '@interfaces/pagina/page';
import { DialogDeleteComponent } from '@componentes/common/dialog-delete/dialog-delete.component';
import { PagesService } from '@servicios/pages.service';
import { PagesComponent } from '../pages/pages.component';
import { RestApi } from '@interfaces/common/rest-api';


@Component({
  selector: 'app-pages-list',
  templateUrl: './pages-list.component.html'
})
export class PagesListComponent implements OnInit {
  private _formBuilder = inject(FormBuilder);
  private _pagesService = inject(PagesService);
  private _snackBar = inject(MatSnackBar);
  private _dialog = inject(MatDialog);


  public searchForm!: FormGroup;
  displayedColumns: string[] = ['id','Pagina', 'Status', 'actionxs'];
  public listPages!:Page[];
  public listPagesSource = new MatTableDataSource<Page>();
  public pageEvent!: PageEvent;
  public totalRows!: number;
  public nRows = 25;
  @ViewChild(MatPaginator) paginator: MatPaginator = {} as MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  ngOnInit(): void {
    this._pagesService.listall().subscribe( (data) => {
      this.listPages = data.data as Page[];
      this.listPagesSource = new MatTableDataSource(this.listPages as Page[]) ;
      this.listPagesSource.paginator = this.paginator;
      this.listPagesSource.sort = this.sort;
    })
    this.createForm();
  }

    addPages() {
      const dialogRef = this._dialog.open(PagesComponent, { width: '350px' });
      dialogRef.afterClosed().subscribe(res => {
        if (typeof res === 'object') {
          this.listPages.push(res.data);
          this.sortList();
          this.listPagesSource.data = this.listPages;
        }
      });
    }

    /**
     * Ordena la lista de tipos de publicidad por estatus y luego por tipo de publicidad.
     */
    sortList() {
      this.listPages.sort(function (a, b) {
      const estatusA = Number(a.estatus); // Convierte a número
      const estatusB = Number(b.estatus); // Convierte a número
      if (estatusA !== estatusB) {
          return estatusB - estatusA; // Ordena numéricamente (0, 1, etc.)
      }
      // Si los 'estatus' son iguales, entonces compara por 'tpublicidad'
      return a.pagina.localeCompare(b.pagina); // Ordena alfabéticamente
      })
    }

    editPages(row: Page) {
      const dialogRef = this._dialog.open(PagesComponent, {
        data: row,
        width: '350px',
      });
      dialogRef.afterClosed().subscribe(res => {
        if (typeof res === 'object') {
          const index = this.listPages.findIndex(page => page.id === res.data.id);
          if (index !== -1) {
            console.log('Antes de Actualizar', this.listPages);
            this.listPages[index] = res.data;
            console.log({'resData': res.data, 'listPages': this.listPages[index], 'fulllistPages': this.listPages});
            this.sortList();
            this.listPagesSource.data = this.listPages;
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
      this._pagesService
      .search(this.searchForm.value)
      .subscribe( (res: RestApi) => {
        if (res.success) {
          this.listPages = res.data as Page[];
          this.totalRows = Number(res.total);
          this.listPagesSource = new MatTableDataSource(this.listPages);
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


    deletePages(id: number) {
      const dialogRef = this._dialog.open(DialogDeleteComponent, {
        width: '350px',
      });
      dialogRef.afterClosed().subscribe(res => {
        if (typeof res !== 'undefined' && res === true) {
          this._pagesService.delete(id).subscribe( (res) => {
            if (res.success) {
              this.openSnackBar(res.message, 'snack-bar-done');
              const itemDelete = this.listPages.findIndex(page => page.id === id);
              this.listPages[itemDelete].estatus = 0;
              this.sortList();
              this.listPagesSource.data = this.listPages;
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
