import { Component, OnInit, inject } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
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
  private _aasesoriaService = inject(AasesoriaService);
  data = inject<Aasesoria>(MAT_DIALOG_DATA);
  private formBuilder = inject(FormBuilder);
  _dialogRef = inject<MatDialogRef<AasesoriaComponent>>(MatDialogRef);
  _dialog = inject(MatDialog);
  private _snackBar = inject(MatSnackBar);

  aasesoriaForm!: FormGroup;
  public titleForm = 'Editar';
  constructor() {
    console.log({"DataRecibida in aasesoria-edit": this.data});

    if (typeof this.data.area === 'undefined') {
      this.titleForm = 'Nueva';
    }
  }

  ngOnInit(): void {
    this.aasesoriaForm = this.formBuilder.group({
      id: this.data.id,
      area: this.data.area,
      estatus: this.data.estatus ?? 1
    });
  }

  save() {
    const payload = { ...this.aasesoriaForm.value, estatus: Number(this.aasesoriaForm.value.estatus) ? 1 : 0 };
    this._aasesoriaService.save(payload, this.titleForm)
    .subscribe( (res) => {
      if (res.success) {
        this.openSnackBar(res.message, 'snack-bar-done');
        const data = {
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
  openSnackBar(message: string[] | undefined, classcss: string) {
    this._snackBar.openFromComponent(SnackBarComponent, {
      duration: 5000,
      data: message,
      panelClass: [classcss],
    });
  }
}
