import { Component, OnInit, inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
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
    data = inject<Profesion>(MAT_DIALOG_DATA, { optional: true });
    private _formBuilder = inject(FormBuilder);
    _dialogRef = inject<MatDialogRef<ProfesionesEditComponent>>(MatDialogRef);
    private _profesionesService = inject(ProfesionesService);
    private _snackBar = inject(MatSnackBar);


    public profesionesForm!: FormGroup;
    public new = true;
    public updated = false;
    public fields : object[] = [
        {   field: 'id',            alias: 'Id del Registro' },
        {   field: 'profesion',   alias: 'Profesion' },
        {   field: 'sigla',         alias: 'Siglas' },
        {   field: 'estatus',       alias: 'Estatus' },
    ];

    ngOnInit(): void {
        this.createForm();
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
            const payload = { ...this.profesionesForm.getRawValue(), estatus: this.profesionesForm.value.estatus ? 1 : 0 };
            this._profesionesService.save(payload).subscribe( (res) => {
                if (res.success === true) {
                    this.openSnackBar(res.message, 'snack-bar-done');
                    this.profesionesForm.get('id')?.setValue(res.data?.id);
                    this._dialogRef.close({'result': true, 'data': this.profesionesForm.value});
                } else {
                    this.openSnackBar(res.message, 'snack-bar-error');
                }
            })
        } else {
            const errors = calculateErrors(this.profesionesForm, this.fields);
            let message = errors.map(error => error.message);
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
    openSnackBar(message : unknown, classcss : string) {
        this._snackBar.openFromComponent(SnackBarComponent, {
            duration: 5000,
            data: message,
            panelClass: [classcss]
        });
    }
}
