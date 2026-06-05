import { Component, OnInit, ViewChild, inject } from '@angular/core';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { ActivatedRoute } from '@angular/router';
import { Subcategoria } from '@interfaces/categoria/subcategoria';
import { CategoriasService } from '@servicios/categorias.service';
import { SubcategoriasService } from '@servicios/subcategorias.service';
import { MatDialog } from '@angular/material/dialog';
import { SubcategoriasComponent } from '../subcategorias/subcategorias.component';
import { DialogDeleteComponent } from '@componentes/common/dialog-delete/dialog-delete.component';
import { SnackBarComponent } from '@componentes/common/snack-bar/snack-bar.component';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-subcategorias-list',
  templateUrl: './subcategorias-list.component.html',
})
export class SubcategoriasListComponent implements OnInit {
  private _route = inject(ActivatedRoute);
  private _subcategoriasSrv = inject(SubcategoriasService);
  private _categoriasSrv = inject(CategoriasService);
  private _dialog = inject(MatDialog);
  private _snackBar = inject(MatSnackBar);


  @ViewChild(MatPaginator) paginator: MatPaginator = {} as MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  public listSubcategoriasSource = new MatTableDataSource<Subcategoria>();
  displayedColumns: string[] = ['id', 'subcategoria', 'estatus', 'actionxs'];
  nRows = 0;
  totalRows = 0;
  public idcategoria!: number;
  public categoria!: string;

  ngOnInit(): void {
    this.idcategoria = Number(this._route.snapshot.params.idcategoria);
    this.getCategoria();
    this.searchSubcategorias();
  }

  searchSubcategorias() {
    this._subcategoriasSrv.search(this.idcategoria).subscribe(
      (res) => {
        this.listSubcategoriasSource = new MatTableDataSource(res.data);
        this.listSubcategoriasSource.paginator = this.paginator;
        this.listSubcategoriasSource.sort = this.sort;
      },
      (err) => {
        console.log(err);
      }
    );
  }

  getCategoria() {
    if (this.idcategoria > 0) {
      this._categoriasSrv.get(this.idcategoria).subscribe(
        (res) => {
          if (res.success) {
            console.log(res.data);
          } else {
            this.openSnackBar(res.message, 'snack-bar-error');
          }
          if (res.data.length > 0) {
            this.categoria = res.data[0].categoria;
          }
    });
    }
  }

  addSubcategoria() {
    const dialogRef = this._dialog.open(SubcategoriasComponent, {
      width: '350px',
      data: { idcategoria: this.idcategoria }
    });
    dialogRef.afterClosed().subscribe(res => {
      if (typeof res === 'object') {
        this.listSubcategoriasSource.data.push(res.data);
        this.listSubcategoriasSource.data = [...this.listSubcategoriasSource.data];
      }
    });
  }

  editSubcategoria(row: Subcategoria) {
    const dialogRef = this._dialog.open(SubcategoriasComponent, {
      data: { ...row, idcategoria: this.idcategoria },
      width: '350px',
    });
    dialogRef.afterClosed().subscribe(res => {
      if (typeof res === 'object') {
        const index = this.listSubcategoriasSource.data.findIndex(item => item.id === res.data.id);
        if (index !== -1) {
            this.listSubcategoriasSource.data[index] = res.data;
            this.listSubcategoriasSource.data = [...this.listSubcategoriasSource.data];
          }
        }
      });
  }

  deleteSubcategoria(id: number) {
    const dialogRef = this._dialog.open(DialogDeleteComponent, {
      width: '350px',
    });
    dialogRef.afterClosed().subscribe(res => {
      if (typeof res !== 'undefined' && res === true) {
        this._subcategoriasSrv.delete(id).subscribe( (res) => {
          if (res.success) {
            this.openSnackBar(res.message, 'snack-bar-done');
            const itemDelete = this.listSubcategoriasSource.data.findIndex(item => item.id === id);
            this.listSubcategoriasSource.data[itemDelete].estatus = false;
            this.listSubcategoriasSource.data = [...this.listSubcategoriasSource.data];
          } else {
            this.openSnackBar(res.message, 'snack-bar-error');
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
