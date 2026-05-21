import { Component, Inject, OnInit, Optional } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { SnackBarComponent } from '../../common/snack-bar/snack-bar.component';
import { calculateErrors } from 'src/app/utils/get-error-validators';
import { Categoria } from '@interfaces/categoria/categoria';
import { CategoriasService } from '@servicios/categorias.service';

@Component({
  selector: 'app-categorias',
  templateUrl: './categorias.component.html',
  styleUrls: ['./categorias.component.scss']
})
export class CategoriasComponent implements OnInit {

  public categoriaForm!: UntypedFormGroup;
  public isNew: boolean = true;
  public title: string = 'Nueva Categoría';
  private fields: Array<Object> = [
    { field: 'id', alias: 'Id del Registro' },
    { field: 'categoria', alias: 'Categoría' },
    { field: 'estatus', alias: 'Estatus' },
  ];

  constructor(
    @Optional() @Inject(MAT_DIALOG_DATA) public data: Categoria,
    private _formBuilder: UntypedFormBuilder,
    public _dialogRef: MatDialogRef<CategoriasComponent>,
    private _categoriasService: CategoriasService,
    private _snackBar: MatSnackBar,
  ) {
    this.createForm();
  }

  ngOnInit(): void {
    if (this.data) {
      this.isNew = false;
      this.title = 'Editar Categoría';
      this.setValuesForm(this.data);
    }
  }

  private setValuesForm(data: Categoria) {
    this.categoriaForm.patchValue({
      id: data.id,
      categoria: data.categoria,
      estatus: Number(data.estatus) === 1
    });
  }

  private createForm() {
    this.categoriaForm = this._formBuilder.group({
      id: [null],
      categoria: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(150)]],
      estatus: [true, Validators.required]
    });
  }

  public save() {
    if (this.categoriaForm.valid) {
      this._categoriasService.save(this.categoriaForm.value, this.isNew).subscribe(res => {
        if (res.success) {
          this.openSnackBar(res.message, 'snack-bar-done');
          this._dialogRef.close({ success: true, data: res.data });
        } else {
          this.openSnackBar(res.message, 'snack-bar-error');
        }
      });
    } else {
      const errors = calculateErrors(this.categoriaForm, this.fields);
      const message: string[] = errors.map(error => error.message as string);
      this.openSnackBar(message, 'snack-bar-error');
    }
  }

  public close() {
    this._dialogRef.close({ success: false });
  }

  private openSnackBar(message: string | string[], classcss: string) {
    this._snackBar.openFromComponent(SnackBarComponent, {
      duration: 5000,
      data: Array.isArray(message) ? message : [message],
      panelClass: [classcss]
    });
  }
}