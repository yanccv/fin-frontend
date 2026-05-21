import { Component, Inject, OnInit, Optional } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { SnackBarComponent } from '../../common/snack-bar/snack-bar.component';
import { MatSnackBar } from '@angular/material/snack-bar';
import { calculateErrors } from 'src/app/utils/get-error-validators';
import { Subcategoria } from '@interfaces/categoria/subcategoria';
import { SubcategoriasService } from '@servicios/subcategorias.service';

@Component({
  selector: 'app-subcategorias',
  templateUrl: './subcategorias.component.html',
  styleUrls: ['./subcategorias.component.scss']
})
export class SubcategoriasComponent implements OnInit {

  public subcategoryForm!: UntypedFormGroup;
  public new: boolean = true;
  public updated: boolean = false;
  public fields : Array < Object > = [
      {   field: 'id',            alias: 'Id del Registro' },
      {   field: 'subcategoria',       alias: 'Subcategoria' },
      {   field: 'estatus',       alias: 'Estatus' },
  ];
  public title: string = 'Nueva Subcategoria';
  private idcategoria!: number;

  constructor(
    @Optional() @Inject(MAT_DIALOG_DATA) public data: any,
    private _formBuilder: UntypedFormBuilder,
    public _dialogRef: MatDialogRef<SubcategoriasComponent>,
    private _subcategoriaService: SubcategoriasService,
    private _snackBar : MatSnackBar,
  ) {
    this.createForm();
  }

  ngOnInit(): void {
    this.idcategoria = this.data.idcategoria;
    if (this.data.id) {
      this.new = false;
      this.title = 'Editar Subcategoria';
      this.setValuesForm(this.data);
    }
  }

  setValuesForm(data: Subcategoria) {
    this.subcategoryForm.get('id')!.setValue(data.id);
    this.subcategoryForm.get('subcategoria')!.setValue(data.subcategoria);
    this.subcategoryForm.get('estatus')!.setValue(Number(data.estatus) == 1 ? true : false);
  }

  createForm() {
      this.subcategoryForm = this._formBuilder.group({
          id: [{ value: '', disabled: !this.new}, Validators.required],
          subcategoria: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(150)]],
          estatus: [true, Validators.required]
      })
  }

  addSubcategory() {
        this.subcategoryForm.get('id')!.setValidators(null);
        this.subcategoryForm.get('id')!.setErrors(null);
        this.save();
  }

  save() {
    if (this.subcategoryForm.valid) {
        const dataToSend = {
          ...this.subcategoryForm.value,
          idcategoria: this.idcategoria
        };
        this._subcategoriaService.save(dataToSend, this.new).subscribe( (res) => {
            if (res.success === true) {
                this.openSnackBar(res.message, 'snack-bar-done');
                this.subcategoryForm.get('id')?.setValue(res.data.id);
                this._dialogRef.close({'result': true, 'data': res.data});
            } else {
                this.openSnackBar(res.message, 'snack-bar-error');
            }
        })
    } else {
        let errors = calculateErrors(this.subcategoryForm, this.fields);
        let message: Array < Object > = errors.map(error => error.message);
        this.openSnackBar(message, 'snack-bar-error');
    }
  }

  close() {
      this._dialogRef.close(this.updated);
  }

  openSnackBar(message : Array < Object >, classcss : string) {
    this._snackBar.openFromComponent(SnackBarComponent, {
        duration: 5000,
        data: message,
        panelClass: [classcss]
    });
  }


}
