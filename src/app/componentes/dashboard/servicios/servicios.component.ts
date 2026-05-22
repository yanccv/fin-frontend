import { Component, OnInit, inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { SnackBarComponent } from '../../common/snack-bar/snack-bar.component';
import { MatSnackBar } from '@angular/material/snack-bar';
import { calculateErrors } from 'src/app/utils/get-error-validators';
import { Servicio } from '@interfaces/servicio/servicio';
import { ServiciosService } from '@servicios/servicios.service';

@Component({
  selector: 'app-servicios',
  templateUrl: './servicios.component.html',
  styleUrls: ['./servicios.component.scss']
})
export class ServiciosComponent implements OnInit {
  data = inject<Servicio>(MAT_DIALOG_DATA, { optional: true });
  private _formBuilder = inject(FormBuilder);
  _dialogRef = inject<MatDialogRef<ServiciosComponent>>(MatDialogRef);
  private _servicioService = inject(ServiciosService);
  private _snackBar = inject(MatSnackBar);


  public servicesForm!: FormGroup;
  public new = true;
  public updated = false;
  public fields : object[] = [
      {   field: 'id',            alias: 'Id del Registro' },
      {   field: 'servicio',       alias: 'Servicio' },
      {   field: 'estatus',       alias: 'Estatus' },
  ];
  public title = 'Nuevo Servicio';

  ngOnInit(): void {
    this.createForm();
    if (this.data !== null) {
      this.new = false;
      this.title = 'Editar Servicio';
      this.setValuesForm(this.data);
    }
    console.log('Servicio Nuevo:', this.new);
  }

    setValuesForm(data: Servicio) {
    this.servicesForm.get('id')!.setValue(data.id);
    this.servicesForm.get('servicio')!.setValue(data.servicio);
    this.servicesForm.get('estatus')!.setValue(Number(data.estatus) == 1 ? true : false);
  }


  createForm() {
      this.servicesForm = this._formBuilder.group({
          id: [{ value: '', disabled: !this.new}, Validators.required],
          servicio: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(150), Validators.pattern("^[a-zA-ZáéíóúñÑÁÉÍÓÚ ]+$")]],
          estatus: [true, Validators.required]
      })
  }

  addService() {
        this.servicesForm.get('id')!.setValidators(null);
        this.servicesForm.get('id')!.setErrors(null);
        this.save();
  }

  save() {
    if (this.servicesForm.valid) {
        this._servicioService.save(this.servicesForm.value, this.new).subscribe( (res) => {
            if (res.success === true) {
                this.openSnackBar(res.message, 'snack-bar-done');
                this.servicesForm.get('id')?.setValue(res.data.id);
                this._dialogRef.close({'result': true, 'data': res.data});
            } else {
                this.openSnackBar(res.message, 'snack-bar-error');
            }
        })
    } else {
        const errors = calculateErrors(this.servicesForm, this.fields);
        const message = errors.map(error => error.message);
        this.openSnackBar(message, 'snack-bar-error');
    }
  }

  close() {
      this._dialogRef.close(this.updated);
  }

  /**
   * @param message array con los mensajes que se quieren mostrar
   * @param classcss info|error
   */
  openSnackBar(message : unknown, classcss : string) {
    this._snackBar.openFromComponent(SnackBarComponent, {
        duration: 5000,
        data: message,
        panelClass: [classcss]
    });
  }


}
