import { Component, Inject, OnInit, Optional } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { Profesion } from '@interfaces/profesion/profesion';
import { ProfesionesService } from '@servicios/profesiones.service';
import { SnackBarComponent } from '../../common/snack-bar/snack-bar.component';
import { MatSnackBar } from '@angular/material/snack-bar';
import { calculateErrors } from 'src/app/utils/get-error-validators';

@Component({
  selector: 'app-profesiones',
  templateUrl: './profesiones-edit.component.html',
  styleUrls: ['./profesiones-edit.component.scss']
})
export class ProfesionesEditComponent implements OnInit {

    public profesionesForm!: UntypedFormGroup;
    public new: boolean = true;
    public updated: boolean = false;
    public fields : Array < Object > = [
        {   field: 'id',            alias: 'Id del Registro' },
        {   field: 'profesion',   alias: 'Profesion' },
        {   field: 'sigla',         alias: 'Siglas' },
        {   field: 'estatus',       alias: 'Estatus' },
    ];
    constructor(
        @Optional() @Inject(MAT_DIALOG_DATA) public data: Profesion,
        private _formBuilder: UntypedFormBuilder,
        public _dialogRef: MatDialogRef<ProfesionesEditComponent>,
        private _profesionesService: ProfesionesService,
        private _snackBar : MatSnackBar,
    ) {
        console.log('Data Insertada en ProfesionesComponent',data);

        this.createForm();

    }

    ngOnInit(): void {
        if (this.data !== null) {
            this.new = false;
            this.setValuesForm(this.data);
        }
        console.log('Profesion Nueva:', this.new);

    }

    setValuesForm(data: Profesion) {
        this.profesionesForm.get('id')!.setValue(data.id);
        this.profesionesForm.get('profesion')!.setValue(data.profesion);
        this.profesionesForm.get('sigla')!.setValue(data.sigla);
        this.profesionesForm.get('estatus')!.setValue(Number(data.estatus) == 1 ? true : false);
    }

    createForm() {
        this.profesionesForm = this._formBuilder.group({
            id: [{ value: '', disabled: !this.new}, Validators.required],
            profesion: ['', [Validators.required, Validators.minLength(4), Validators.maxLength(150), Validators.pattern("^[a-zA-ZáéíóúñÑÁÉÍÓÚ ]+$")]],
            sigla: ['', Validators.required],
            estatus: [false, Validators.required]
        })
    }

    addProfesion() {
        this.profesionesForm.get('id')!.setValidators(null);
        this.profesionesForm.get('id')!.setErrors(null);
        this.save();
    }

    save() {
        if (this.profesionesForm.valid) {
            this._profesionesService.save(this.profesionesForm.value).subscribe( (res) => {
                if (res.success === true) {
                    // this.updated = true;
                    this.openSnackBar(res.message, 'snack-bar-done');
                    this.profesionesForm.get('id')?.setValue(res.data.id);
                    this._dialogRef.close({'result': true, 'data': this.profesionesForm.value});
                } else {
                    this.openSnackBar(res.message, 'snack-bar-error');
                }
            })
        } else {
            let errors = calculateErrors(this.profesionesForm, this.fields);
            let message: Array < Object > = errors.map(error => error.message);
            if (message.length > 4) {
                message = ['Hay Muchos Campos <strong>Vacios o Invalidos</strong>'];
            }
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
