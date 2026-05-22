import { Component, OnInit, ViewChild, inject } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { MatPaginator, PageEvent } from '@angular/material/paginator';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { SnackBarComponent } from '../../common/snack-bar/snack-bar.component';
import { DialogDeleteComponent } from '@componentes/common/dialog-delete/dialog-delete.component';
import { Categoria } from '@interfaces/categoria/categoria';
import { CategoriasService } from '@servicios/categorias.service';
import { CategoriasComponent } from '../categorias/categorias.component';
import { RestApi } from '@interfaces/common/rest-api';

@Component({
  selector: 'app-categorias-list',
  templateUrl: './categorias-list.component.html',
})
export class CategoriasListComponent implements OnInit {
  private _formBuilder = inject(FormBuilder);
  private _categoriasService = inject(CategoriasService);
  private _snackBar = inject(MatSnackBar);
  private _dialog = inject(MatDialog);


  public searchForm!: FormGroup;
  displayedColumns: string[] = ['id', 'categoria', 'estatus', 'actionmd'];
  public listCategorias: Categoria[] = [];
  public listCategoriasSource = new MatTableDataSource<Categoria>();
  public pageEvent!: PageEvent;
  public totalRows = 0;
  public nRows = 25;
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  ngOnInit(): void {
    this._categoriasService.listall().subscribe(data => {
      this.listCategorias = data.data as Categoria[];
      this.listCategoriasSource = new MatTableDataSource(this.listCategorias);
      this.listCategoriasSource.paginator = this.paginator;
      this.listCategoriasSource.sort = this.sort;
    });
    this.createForm();
  }

  addCategoria() {
    const dialogRef = this._dialog.open(CategoriasComponent, { width: '450px' });
    dialogRef.afterClosed().subscribe(res => {
      if (res && res.success) {
        this.listCategorias.push(res.data);
        this.sortList();
        this.listCategoriasSource.data = [...this.listCategorias];
      }
    });
  }

  sortList() {
    this.listCategorias.sort((a, b) => {
      if (a.estatus !== b.estatus) {
        return b.estatus - a.estatus;
      }
      return a.categoria.localeCompare(b.categoria);
    });
  }

  editCategoria(row: Categoria) {
    const dialogRef = this._dialog.open(CategoriasComponent, {
      data: row,
      width: '450px',
    });
    dialogRef.afterClosed().subscribe(res => {
      if (res && res.success) {
        const index = this.listCategorias.findIndex(cat => cat.id === res.data.id);
        if (index !== -1) {
          this.listCategorias[index] = res.data;
          this.sortList();
          this.listCategoriasSource.data = [...this.listCategorias];
        }
      }
    });
  }

  searchCategorias(event?: PageEvent) {
    if (event) {
      this.searchForm.get('page')!.setValue(event.pageIndex);
      this.searchForm.get('numRows')!.setValue(event.pageSize);
    }
    this._categoriasService.search(this.searchForm.value).subscribe((res: RestApi) => {
      if (res.success) {
        this.listCategorias = res.data as Categoria[];
        this.totalRows = Number(res.total);
        this.listCategoriasSource.data = this.listCategorias;
        if (this.searchForm.get('page')!.value === 0) {
          this.paginator.firstPage();
        }
      }
    });
  }

  createForm() {
    this.searchForm = this._formBuilder.group({
      page: 0,
      numRows: this.nRows,
      searchFrase: '',
    });
  }

  deleteCategoria(id: number) {
    const dialogRef = this._dialog.open(DialogDeleteComponent, { width: '350px' });
    dialogRef.afterClosed().subscribe(res => {
      if (res === true) {
        this._categoriasService.delete(id).subscribe(apiRes => {
          if (apiRes.success) {
            this.openSnackBar(apiRes.message, 'snack-bar-done');
            const itemDelete = this.listCategorias.findIndex(cat => cat.id === id);
            if (itemDelete !== -1) {
              this.listCategorias[itemDelete].estatus = 0;
              this.sortList();
              this.listCategoriasSource.data = this.listCategorias;
            }
          } else {
            this.openSnackBar(apiRes.message, 'snack-bar-error');
          }
        });
      }
    });
  }

  openSnackBar(message: string[] | undefined, classcss: string) {
    this._snackBar.openFromComponent(SnackBarComponent, {
      duration: 5000,
      data: message,
      panelClass: [classcss],
    });
  }
}
