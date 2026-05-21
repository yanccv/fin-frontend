import { Component, Inject, OnInit, Optional } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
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

  public servicesForm!: UntypedFormGroup;
  public new: boolean = true;
  public updated: boolean = false;
  public fields : Array < Object > = [
      {   field: 'id',            alias: 'Id del Registro' },
      {   field: 'servicio',       alias: 'Servicio' },
      {   field: 'estatus',       alias: 'Estatus' },
  ];
  public title: string = 'Nuevo Servicio';
  constructor(
    @Optional() @Inject(MAT_DIALOG_DATA) public data: Servicio,
    private _formBuilder: UntypedFormBuilder,
    public _dialogRef: MatDialogRef<ServiciosComponent>,
    private _servicioService: ServiciosService,
    private _snackBar : MatSnackBar,
  ) {
    this.createForm();
  }

  ngOnInit(): void {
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
                // this.updated = true;
                this.openSnackBar(res.message, 'snack-bar-done');
                this.servicesForm.get('id')?.setValue(res.data.id);
                this._dialogRef.close({'result': true, 'data': res.data});
            } else {
                this.openSnackBar(res.message, 'snack-bar-error');
            }
        })
    } else {
        let errors = calculateErrors(this.servicesForm, this.fields);
        let message: Array < Object > = errors.map(error => error.message);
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
  openSnackBar(message : Array < Object >, classcss : string) {
    this._snackBar.openFromComponent(SnackBarComponent, {
        duration: 5000,
        data: message,
        panelClass: [classcss]
    });
  }


}
