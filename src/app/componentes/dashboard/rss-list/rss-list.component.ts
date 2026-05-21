import { Component, OnInit, ViewChild } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatPaginator, PageEvent } from '@angular/material/paginator';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { SnackBarComponent } from '@componentes/common/snack-bar/snack-bar.component';
import { RSocial } from '@interfaces/rsocial/rsocial';
import { RsocialesService } from '@servicios/rsociales.service';
import { RssEditComponent } from '../rss-edit/rss-edit.component';
import { DialogDeleteComponent } from '@componentes/common/dialog-delete/dialog-delete.component';

@Component({
  selector: 'app-rss-list',
  templateUrl: './rss-list.component.html',
})
export class RssListComponent implements OnInit {

  RSocial = [];
  displayedColumns: string[] = ['id','Red','Icono', 'Estatus', 'actionxs'];
  public rssList: RSocial[] = [];
  public rssListSource: MatTableDataSource<RSocial> = new MatTableDataSource();
  public pageEvent!: PageEvent;
  public totalRows!: number;
  @ViewChild(MatPaginator) paginator: MatPaginator = {} as MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;
  constructor(
    private _rss: RsocialesService,
    private _snackBar: MatSnackBar,
    private _matDialog: MatDialog
  ) {
    this._rss.listallRSS().subscribe( (res) => {
      if (res.success) {
        this.rssList = res.data as RSocial[];
        this.totalRows = Number(res.data.length);
        this.rssListSource = new MatTableDataSource(this.rssList);
      } else {
        this.openSnackBar(['Error al Cargar el listado de Redes Sociales'], 'snack-bar-error')
      }
    })
  }

  ngOnInit(): void {
  }

  /**
   * Abre un modal, para ingresar la informacion de una nueva red social
   */
  addRss() {
    const dialogRef = this._matDialog.open(RssEditComponent, {
      maxWidth: '750px',
      data: <RSocial> {}
    });
    dialogRef.afterClosed().subscribe(res => {
      if (typeof res === 'object' ) {
        if (res.add) {
          this.addObjectToArray(this.rssList, res.data);
          this.rssListSource.data =  this.rssList
        }
      }
      console.log('Retorno ',res);
    });
  }

  /**
   * Agrega una nueva red al Array de Objetos de las Redes Sociales
   * @param arrayData
   * @param newData
   */
  addObjectToArray(arrayData: RSocial[], newData:RSocial) {
    arrayData.push(newData);
    console.log(arrayData);

  }

  /**
   * Actualiza la informacion de la red en el Array de Objetos de las Redes Sociales
   * @param arrayData
   * @param newData
   */
  updateArrayData(arrayData: any[], newData: any) {
    const i = arrayData.findIndex(item => item.id === newData.id)
    for (const key in newData) {
      arrayData[i][key] = newData[key]
    }
  }

  /**
   * Abre un modal, para permitir la edicion de la red social
   * @param row data completa de la red social a editar
   */
  editRss(row: RSocial) {
    const dialogRef = this._matDialog.open(RssEditComponent, {
      maxWidth: '750px',
      data: <RSocial> row
    });
    dialogRef.afterClosed().subscribe(res => {
      if (typeof res === 'object' ) {
        if (!res.add) {
          this.updateArrayData(this.rssList, res.data);
          this.rssListSource.data =  this.rssList
        }
      }
      console.log('Retorno ',res);
    });
  }

  /**
   * con el row.id elimina la red correspondiente
   * @param row informacion completa de la red social
   */
  removeRss(row: RSocial) {
    const dialogRef = this._matDialog.open(DialogDeleteComponent, {
      width: '350px',
    });
    dialogRef.afterClosed().subscribe(res => {
      if (typeof res !== 'undefined' && res === true) {
        this._rss.removeRss(row.id).subscribe( (res) => {
          if (res.success) {
            this.openSnackBar(res.message, 'snack-bar-done');
            const i = this.rssList.findIndex(rss => rss.id == row.id);
            this.rssList.splice(i, 1);
            this.rssListSource.data = this.rssList;
          } else {
            this.openSnackBar(res.message, 'snack-bar-error');
          }
        });
      }
    });


  }

  rows() {
    return this.rssListSource.data.length;
  }

  /**
   * @param message array con los mensajes que se quieren mostrar
   * @param classcss info|error
   */
  openSnackBar(message: Array<Object>, classcss: string) {
    this._snackBar.openFromComponent(SnackBarComponent, {
        duration: 5000,
        data: message,
        panelClass: [classcss],
    });
  }
}
