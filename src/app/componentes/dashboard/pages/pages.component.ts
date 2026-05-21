import { Component, Inject, OnInit, Optional } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { Page } from '@interfaces/pagina/page';
import { SnackBarComponent } from '../../common/snack-bar/snack-bar.component';
import { MatSnackBar } from '@angular/material/snack-bar';
import { calculateErrors } from 'src/app/utils/get-error-validators';
import { PagesService } from '@servicios/pages.service';

@Component({
  selector: 'app-pages',
  templateUrl: './pages.component.html',
  styleUrls: ['./pages.component.scss']
})
export class PagesComponent implements OnInit {

  public pagesForm!: UntypedFormGroup;
  public new: boolean = true;
  public updated: boolean = false;
  public fields : Array < Object > = [
      {   field: 'id',            alias: 'Id del Registro' },
      {   field: 'pagina',   alias: 'Pagina' },
      {   field: 'estatus',       alias: 'Estatus' },
  ];
  public title: string = 'Nueva Pagina';
  constructor(
    @Optional() @Inject(MAT_DIALOG_DATA) public data: Page,
    private _formBuilder: UntypedFormBuilder,
    public _dialogRef: MatDialogRef<PagesComponent>,
    private _pagesService: PagesService,
    private _snackBar : MatSnackBar,
  ) {
    this.createForm();
  }

  ngOnInit(): void {
        if (this.data !== null) {
            this.new = false;
            this.title = 'Editar Pagina';
            this.setValuesForm(this.data);
        }
        console.log('Pagina Nuevo:', this.new);
  }

  setValuesForm(data: Page) {
    this.pagesForm.get('id')!.setValue(data.id);
    this.pagesForm.get('pagina')!.setValue(data.pagina);
    this.pagesForm.get('estatus')!.setValue(Number(data.estatus) == 1 ? true : false);
  }

  createForm() {
      this.pagesForm = this._formBuilder.group({
          id: [{ value: '', disabled: !this.new}, Validators.required],
          pagina: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(150), Validators.pattern("^[a-zA-ZáéíóúñÑÁÉÍÓÚ ]+$")]],
          estatus: [true, Validators.required]
      })
  }

  addPage() {
        this.pagesForm.get('id')!.setValidators(null);
        this.pagesForm.get('id')!.setErrors(null);
        this.save();
  }

  save() {
    if (this.pagesForm.valid) {
        this._pagesService.save(this.pagesForm.value, this.new).subscribe( (res) => {
            if (res.success === true) {
                // this.updated = true;
                this.openSnackBar(res.message, 'snack-bar-done');
                this.pagesForm.get('id')?.setValue(res.data.id);
                this._dialogRef.close({'result': true, 'data': res.data});
            } else {
                this.openSnackBar(res.message, 'snack-bar-error');
            }
        })
    } else {
        let errors = calculateErrors(this.pagesForm, this.fields);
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
