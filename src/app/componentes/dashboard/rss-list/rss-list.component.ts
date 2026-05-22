import { Component, OnInit, ViewChild, inject } from '@angular/core';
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
  private _rss = inject(RsocialesService);
  private _snackBar = inject(MatSnackBar);
  private _matDialog = inject(MatDialog);


  RSocial = [];
  displayedColumns: string[] = ['id','Red','Icono', 'Estatus', 'actionxs'];
  public rssList: RSocial[] = [];
  public rssListSource = new MatTableDataSource<RSocial>();
  public pageEvent!: PageEvent;
  public totalRows!: number;
  @ViewChild(MatPaginator) paginator: MatPaginator = {} as MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;
  constructor() {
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
      data: {} as RSocial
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
  updateArrayData(arrayData: RSocial[], newData: RSocial) {
    const i = arrayData.findIndex(item => item.id === newData.id)
    Object.assign(arrayData[i], newData)
  }

  /**
   * Abre un modal, para permitir la edicion de la red social
   * @param row data completa de la red social a editar
   */
  editRss(row: RSocial) {
    const dialogRef = this._matDialog.open(RssEditComponent, {
      maxWidth: '750px',
      data: row as RSocial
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
  openSnackBar(message: string[] | undefined, classcss: string) {
    this._snackBar.openFromComponent(SnackBarComponent, {
        duration: 5000,
        data: message,
        panelClass: [classcss],
    });
  }
}
