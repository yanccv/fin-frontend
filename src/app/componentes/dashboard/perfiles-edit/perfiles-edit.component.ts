import { Component, Inject, OnInit } from '@angular/core';

import { UntypedFormBuilder, UntypedFormGroup,} from '@angular/forms';
import { MatDialog, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
// import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';

import { Perfil } from '@interfaces/perfil/perfil';
import { SnackBarComponent } from '../../common/snack-bar/snack-bar.component';
import { PerfilesService } from '@servicios/perfiles.service';


@Component({
  selector: 'app-edit-perfiles',
  templateUrl: './perfiles-edit.component.html',
  styleUrls: ['./perfiles-edit.component.scss']
})
export class PerfilesEditComponent implements OnInit {
  perfilesForm!: UntypedFormGroup;
  public titleForm = 'Edit';
  constructor(
    private _perfilesService: PerfilesService,
    @Inject(MAT_DIALOG_DATA) public data: Perfil,
    private formBuilder: UntypedFormBuilder,
    public _dialogRef: MatDialogRef<PerfilesEditComponent>,
    public _dialog: MatDialog,
    private _snackBar: MatSnackBar,
    ) {
      if (typeof this.data.perfil === 'undefined') {
        this.titleForm = 'New';
      }
  }

  ngOnInit(): void {

    this.perfilesForm = this.formBuilder.group({
      id: this.data.id,
      perfil: this.data.perfil,
      estatus: this.data.estatus
    });
  }

  save() {
    this._perfilesService.save(this.perfilesForm.value, this.titleForm)
    .subscribe( (res) => {
      if (res.success) {
        this.openSnackBar(res.message, 'done');
        let data = {
          type: this.titleForm,
          data: this.perfilesForm.value
        }
        this._dialogRef.close(data);
      } else {
        this.openSnackBar(res.message, 'error');
      }
    })
  }

  close() {
    this._dialogRef.close();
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
