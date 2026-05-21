import { Component, Inject, OnInit, Optional } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { Page } from '@interfaces/pagina/page';
import { SnackBarComponent } from '../../common/snack-bar/snack-bar.component';
import { MatSnackBar } from '@angular/material/snack-bar';
import { calculateErrors } from 'src/app/utils/get-error-validators';
import { PagesService } from '@servicios/pages.service';
import { PublicidadSeccionesService } from '@servicios/publicidad-seccion.service';
import { PublicidadSeccion } from '@interfaces/publicity/publicidad-seccion';
import { Observable } from 'rxjs';
import { map, startWith } from 'rxjs/operators';

@Component({
  selector: 'app-publicidad-secciones',
  templateUrl: './publicidad-secciones.component.html',
  styleUrls: ['./publicidad-secciones.component.scss']
})
export class PublicidadSeccionesComponent implements OnInit {

  public seccionForm!: UntypedFormGroup;
  public pagesList!: Page[];
  public filteredPage!: Observable < Page[] >;;
  public new: boolean = true;
  public updated: boolean = false;
  public fields : Array < Object > = [
      {   field: 'id',            alias: 'Id del Registro' },
      {   field: 'seccion',       alias: 'Seccion' },
      {   field: 'pagina',        alias: 'Pagina' },
      {   field: 'estatus',       alias: 'Estatus' },
  ];
  public title: string = 'Nueva Seccion Publicitaria';

  constructor(
    @Optional() @Inject(MAT_DIALOG_DATA) public data: PublicidadSeccion,
    private _formBuilder: UntypedFormBuilder,
    public _dialogRef: MatDialogRef<PublicidadSeccionesComponent>,
    private _pagesService: PagesService,
    private _publicidadSeccionService: PublicidadSeccionesService,
    private _snackBar : MatSnackBar,
  ) {
    this.createForm();
  }

  ngOnInit(): void {
    if (this.data !== null) {
      this.new = false;
      this.title = 'Editar Seccion';
      this.setValuesForm(this.data);
    }
    console.log('Data Insertada:', this.data);

    this._pagesService.list().subscribe((res) => {
      this.pagesList = <Page[]>res.data;
      this.filteredPage = this.seccionForm.get('pagina')!.valueChanges.pipe(startWith(''), map(value => (typeof value === 'string' ? value : value.caption)), map(menu => (menu ? this._filterPage(menu) : this.pagesList.slice())),);
      console.log('Pages List:', this.pagesList);
    });
    console.log('Seccion Nueva:', this.new);
  }

  displayFnPage(pagina : Page): string {
    console.log('displayfnPadre return ', pagina && pagina.pagina ? pagina.pagina : '');
    return pagina && pagina.pagina ? pagina.pagina : '';
  }

  private _filterPage(filtroPage : string): Page[]{
    console.log('filter:', filtroPage);
    const filterValue = filtroPage.toLowerCase();
    return this.pagesList.filter(option => option.pagina.toLowerCase().includes(filterValue));
  }

  setValuesForm(data: PublicidadSeccion) {
    this.seccionForm.get('id')!.setValue(data.id);
    this.seccionForm.get('seccion')!.setValue(data.seccion);
    this.seccionForm.get('pagina')!.setValue(data.pagina);
    this.seccionForm.get('estatus')!.setValue(Number(data.estatus) == 1 ? true : false);
  }

  createForm() {
      this.seccionForm = this._formBuilder.group({
          id: [{ value: '', disabled: !this.new}, Validators.required],
          seccion: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(150), Validators.pattern("^[a-zA-Z0-9áéíóúñÑÁÉÍÓÚ ]+$")]],
          pagina: ['', [Validators.required]],
          estatus: [true, Validators.required]
      })
  }

  addPage() {
        this.seccionForm.get('id')!.setValidators(null);
        this.seccionForm.get('id')!.setErrors(null);
        this.save();
  }

  save() {
    console.log(this.seccionForm.value);

    if (this.seccionForm.valid) {
        this._publicidadSeccionService.save(this.seccionForm.value, this.new).subscribe( (res) => {
            if (res.success === true) {
                // this.updated = true;
                this.openSnackBar(res.message, 'snack-bar-done');
                this.seccionForm.get('id')?.setValue(res.data.id);
                this._dialogRef.close({'result': true, 'data': res.data});
            } else {
                this.openSnackBar(res.message, 'snack-bar-error');
            }
        })
    } else {
        let errors = calculateErrors(this.seccionForm, this.fields);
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
