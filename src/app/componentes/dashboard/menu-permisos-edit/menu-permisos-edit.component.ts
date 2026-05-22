import { Component, OnInit, inject } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { Permiso } from '@interfaces/permiso/permiso';
import { PermisosService } from '@servicios/permisos.service';

@Component({
  selector: 'app-menu-permisos-edit',
  templateUrl: './menu-permisos-edit.component.html',
  styleUrls: ['./menu-permisos-edit.component.scss']
})
export class MenuPermisosEditComponent implements OnInit {
  data = inject(MAT_DIALOG_DATA);
  _dialogRef = inject<MatDialogRef<MenuPermisosEditComponent>>(MatDialogRef);
  private _permisosService = inject(PermisosService);

  public permiso: string;
  private type = 0;
  public listPermisos!: Permiso[];
  constructor() {
      const data = this.data;

      this.type = data.permiso == '' ? 1 : 0;
      this.permiso = data.permiso;

      this._permisosService.list().subscribe( (res) => {
        if (res.success) {
          const dataPermisos = res.data as Permiso[];
          dataPermisos.forEach((item, index) => {
            const found = data.permisos.find((element: string) => element == item.permiso);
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
    const data = {
      type: this.type,
      permiso: this.permiso
    };
    this._dialogRef.close(data);
  }

  close() {
    this._dialogRef.close();
  }
}
