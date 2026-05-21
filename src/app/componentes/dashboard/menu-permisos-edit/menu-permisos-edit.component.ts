import { Component, OnInit, Inject } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { Permiso } from '@interfaces/permiso/permiso';
import { PermisosService } from '@servicios/permisos.service';

@Component({
  selector: 'app-menu-permisos-edit',
  templateUrl: './menu-permisos-edit.component.html',
  styleUrls: ['./menu-permisos-edit.component.scss']
})
export class MenuPermisosEditComponent implements OnInit {
  public permiso: string;
  private type: number = 0;
  public listPermisos!: Permiso[];
  constructor(
    @Inject(MAT_DIALOG_DATA) public data: any,
    public _dialogRef: MatDialogRef<MenuPermisosEditComponent>,
    private _permisosService: PermisosService
    ) {
      this.type = data.permiso == '' ? 1 : 0;
      this.permiso = data.permiso;

      this._permisosService.list().subscribe( (res) => {
        if (res.success) {
          let dataPermisos = res.data as Permiso[];
          dataPermisos.forEach((item, index) => {
            const found = data.permisos.find((element: any) => element == item.permiso);
            if (typeof found !== 'undefined' && this.permiso !== item.permiso) {
              delete(dataPermisos[index]);
            }
          });
          this.listPermisos = dataPermisos.filter(permiso => typeof permiso !== 'undefined') as Permiso[];
        }
      })

    }

  ngOnInit(): void {
  }

  displayFnPermiso(permiso : Permiso): string {
    return permiso && permiso.permiso ? permiso.permiso : '';
}

  save() {
    console.log('Guardando');
    let data = {
      type: this.type,
      permiso: this.permiso
    };
    this._dialogRef.close(data);
  }

  close() {
    this._dialogRef.close();
  }
}
