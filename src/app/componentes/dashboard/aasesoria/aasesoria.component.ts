import { Component, Inject, OnInit } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialog, MatDialogRef } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Aasesoria } from '@interfaces/aasesoria/aasesoria';
import { AasesoriaService } from '@servicios/aasesoria.service';
import { SnackBarComponent } from '../../common/snack-bar/snack-bar.component';

@Component({
  selector: 'app-aasesoria',
  templateUrl: './aasesoria.component.html',
  styleUrls: ['./aasesoria.component.scss']
})
export class AasesoriaComponent implements OnInit {
  aasesoriaForm!: UntypedFormGroup;
  public titleForm = 'Editar';
  constructor(
    private _aasesoriaService: AasesoriaService,
    @Inject(MAT_DIALOG_DATA) public data: Aasesoria,
    private formBuilder: UntypedFormBuilder,
    public _dialogRef: MatDialogRef<AasesoriaComponent>,
    public _dialog: MatDialog,
    private _snackBar: MatSnackBar,
  ) {
    console.log({"DataRecibida in aasesoria-edit": this.data});

    if (typeof this.data.area === 'undefined') {
      this.titleForm = 'Nueva';
    }
  }

  ngOnInit(): void {
    this.aasesoriaForm = this.formBuilder.group({
      id: this.data.id,
      area: this.data.area,
      estatus: Number(this.data.estatus)
    });
  }

  save() {
    this._aasesoriaService.save(this.aasesoriaForm.value, this.titleForm)
    .subscribe( (res) => {
      if (res.success) {
        this.openSnackBar(res.message, 'snack-bar-done');
        let data = {
          type: this.titleForm,
          data: res.data as Aasesoria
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
  openSnackBar(message: Array<Object>, classcss: string) {
    this._snackBar.openFromComponent(SnackBarComponent, {
      duration: 5000,
      data: message,
      panelClass: [classcss],
    });
  }
}
