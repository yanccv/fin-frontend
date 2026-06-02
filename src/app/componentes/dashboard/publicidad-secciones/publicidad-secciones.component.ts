import { Component, OnInit, inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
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
  data = inject<PublicidadSeccion>(MAT_DIALOG_DATA, { optional: true });
  private _formBuilder = inject(FormBuilder);
  _dialogRef = inject<MatDialogRef<PublicidadSeccionesComponent>>(MatDialogRef);
  private _pagesService = inject(PagesService);
  private _publicidadSeccionService = inject(PublicidadSeccionesService);
  private _snackBar = inject(MatSnackBar);


  public seccionForm!: FormGroup;
  public pagesList!: Page[];
  public filteredPage!: Observable < Page[] >;;
  public new = true;
  public updated = false;
  public fields : object[] = [
      {   field: 'id',            alias: 'Id del Registro' },
      {   field: 'seccion',       alias: 'Seccion' },
      {   field: 'pagina',        alias: 'Pagina' },
      {   field: 'estatus',       alias: 'Estatus' },
  ];
  public title = 'Nueva Seccion Publicitaria';

  ngOnInit(): void {
    this.createForm();
    if (this.data !== null) {
      this.new = false;
      this.title = 'Editar Seccion';
      this.setValuesForm(this.data);
    }
    console.log('Data Insertada:', this.data);

    this._pagesService.list().subscribe((res) => {
      this.pagesList = res.data as Page[];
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
    if (this.seccionForm.valid) {
        const raw = this.seccionForm.getRawValue();
        const payload: Record<string, unknown> = {
            seccion: raw.seccion,
            idpagina: typeof raw.pagina === 'object' ? raw.pagina.id : raw.pagina,
            estatus: raw.estatus ? 1 : 0,
        };
        if (raw.id) payload.id = Number(raw.id);
        this._publicidadSeccionService.save(payload, this.new).subscribe( (res) => {
            if (res.success === true) {
                this.openSnackBar(res.message, 'snack-bar-done');
                this.seccionForm.get('id')?.setValue(res.data.id);
                this._dialogRef.close({'result': true, 'data': res.data});
            } else {
                this.openSnackBar(res.message, 'snack-bar-error');
            }
        })
    } else {
        const errors = calculateErrors(this.seccionForm, this.fields);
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
