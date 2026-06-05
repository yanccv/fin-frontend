import { Component, OnInit, inject } from '@angular/core';

import { FormBuilder, FormGroup,} from '@angular/forms';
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
  private _perfilesService = inject(PerfilesService);
  data = inject<Perfil>(MAT_DIALOG_DATA);
  private formBuilder = inject(FormBuilder);
  _dialogRef = inject<MatDialogRef<PerfilesEditComponent>>(MatDialogRef);
  _dialog = inject(MatDialog);
  private _snackBar = inject(MatSnackBar);

  perfilesForm!: FormGroup;
  public titleForm = 'Edit';
  constructor() {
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
        this.openSnackBar(res.message, 'snack-bar-done');
        const data = {
          type: this.titleForm,
          data: this.perfilesForm.value
        }
        this._dialogRef.close(data);
      } else {
        this.openSnackBar(res.message, 'snack-bar-error');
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
  openSnackBar(message: string[] | undefined, classcss: string) {
    this._snackBar.openFromComponent(SnackBarComponent, {
      duration: 5000,
      data: message,
      panelClass: [classcss],
    });
  }

}
