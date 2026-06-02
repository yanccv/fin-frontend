import { Component, OnInit, ViewChild, inject } from '@angular/core';

import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { MatDialog } from '@angular/material/dialog';
import { Aasesoria } from '@interfaces/aasesoria/aasesoria';
import { DialogDeleteComponent } from '@componentes/common/dialog-delete/dialog-delete.component';
// import { Observable } from 'rxjs';
import { MatSnackBar } from '@angular/material/snack-bar';
import { SnackBarComponent } from '../../common/snack-bar/snack-bar.component';
import { AasesoriaService } from '@servicios/aasesoria.service';
import { AasesoriaComponent } from '../aasesoria/aasesoria.component';

@Component({
  selector: 'app-aasesoria-list',
  templateUrl: './aasesoria-list.component.html',
})
export class AasesoriaListComponent implements OnInit {
  private _aasesoriaService = inject(AasesoriaService);
  _dialog = inject(MatDialog);
  private _snackBar = inject(MatSnackBar);


  displayedColumns: string[] = ['id', 'area','estatus','actionxs'];
  public aasesoriaInfo!: MatTableDataSource<Aasesoria>;
  public aasesoria: Aasesoria[] = [];

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  constructor() {
    this._aasesoriaService.listall().subscribe( (data) => {
      this.aasesoria = data.data as Aasesoria[];
      this.aasesoriaInfo = new MatTableDataSource(this.aasesoria as Aasesoria[]) ;
      this.aasesoriaInfo.paginator = this.paginator;
      this.aasesoriaInfo.sort = this.sort;
    })
  }

  ngOnInit(): void {
  }


  addAsesoria() {
    const dialogRef = this._dialog.open(AasesoriaComponent, {
      width: '750px',
      data: {} as Aasesoria
    });
    dialogRef.afterClosed().subscribe(res => {
      if (typeof res === 'object') {
        this.aasesoria.push(res.data);
        this.aasesoriaInfo.data = this.aasesoria;
      }
      console.log('Respuesta del Cierre Aasesoria', res);
    });
  }

  editAsesoria(row: Aasesoria) {
    const dialogRef = this._dialog.open(AasesoriaComponent, {
      width: '750px',
      data:  row as Aasesoria
    });
    dialogRef.afterClosed().subscribe(res => {
      if (typeof res === 'object' && res.data) {
        const idx = this.aasesoria.findIndex(o => o.id === res.data.id);
        if (idx !== -1) {
          this.aasesoria[idx] = res.data;
          this.aasesoriaInfo.data = this.aasesoria;
        }
      }
    });
  }

  deleteAsesoria(id: number) {
    const dialogRef = this._dialog.open(DialogDeleteComponent, {
      width: '350px',
    });
    dialogRef.afterClosed().subscribe(res => {
      if (typeof res !== 'undefined' && res === true) {
        this._aasesoriaService.remove(id).subscribe( (res) => {
          if (res.success) {
            this.openSnackBar(res.message, 'snack-bar-done');
            this.aasesoria = this.aasesoria.filter(perfil => perfil.id !== id);
            this.aasesoriaInfo.data = this.aasesoria;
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
