import { Component, OnInit, inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialog, MatDialogRef } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { SnackBarComponent } from '@componentes/common/snack-bar/snack-bar.component';
import { RSocial } from '@interfaces/rsocial/rsocial';
import { RsocialesService } from '@servicios/rsociales.service';

@Component({
  selector: 'app-rss-edit',
  templateUrl: './rss-edit.component.html',
  styleUrls: ['./rss-edit.component.scss']
})
export class RssEditComponent implements OnInit {
  data = inject<RSocial>(MAT_DIALOG_DATA, { optional: true });
  private _fb = inject(FormBuilder);
  private _dialog = inject(MatDialog);
  private _snackBar = inject(MatSnackBar);
  private _rssService = inject(RsocialesService);
  _dialogRef = inject<MatDialogRef<RssEditComponent>>(MatDialogRef);

  public new = false;
  public rssForm: FormGroup = new FormGroup({});
  constructor() {
    if (this.data && Object.keys(this.data).length === 0) {
      this.new = true;
    }
  }

  ngOnInit(): void {
    this.createForm();
    if (this.data) {
      this.setValuesToForm(this.data);
    }
  }

  /**
   * Guarda la Red Social, Nueva o Actualizacion de alguna existente
   */
  save() {
    if (this.rssForm.valid) {
      this._rssService.saveRss(this.rssForm.value).subscribe(
        (res) => {
          if (res.success) {
            this.openSnackBar(res.message, 'snack-bar-done');

            this._dialogRef.close({'add': this.new, 'data': res.data });
          } else {
            this.openSnackBar(res.message, 'snack-bar-error');
          }
        }
      )
    } else {
      this.openSnackBar(['Campos Invalidos'], 'snack-bar-error');
    }
  }

  close() {
    this._dialog.closeAll();
  }

  /**
   * Asigna los valores a los campos de los formularios
   * @param values
   */
  setValuesToForm(values: RSocial) {
    this.rssForm.get('id')?.setValue(values.id);
    this.rssForm.get('nombre')?.setValue(values.nombre);
    this.rssForm.get('icon')?.setValue(values.icon);
    this.rssForm.get('estatus')?.setValue(values.estatus == 1 ? true : false);
  }

  /**
   * Creacion del Formulario
   */
  createForm() {
    this.rssForm = this._fb.group({
      id: [''],
      nombre: ['', [Validators.required]],
      icon: ['', [Validators.required]],
      estatus: ['', [Validators.required]],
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
