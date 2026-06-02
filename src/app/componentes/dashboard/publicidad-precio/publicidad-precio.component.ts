import { Component, OnInit, inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { SnackBarComponent } from '../../common/snack-bar/snack-bar.component';
import { MatSnackBar } from '@angular/material/snack-bar';
import { calculateErrors } from 'src/app/utils/get-error-validators';
import { PublicidadSeccionesService } from '@servicios/publicidad-seccion.service';
import { PublicidadSeccion } from '@interfaces/publicity/publicidad-seccion';
import { Observable } from 'rxjs';
import { map, startWith } from 'rxjs/operators';
import { PublicidadTipo } from '@interfaces/publicity/publicidad-tipo';
import { PublicidadPrecioService } from '@servicios/publicidad-precio.service';
import { PublicidadTipoService } from '@servicios/publicidad-tipo.service';
import { PublicidadPrecio } from '@interfaces/publicity/publicidad-precio';
import { ServiciosService } from '@servicios/servicios.service';

@Component({
  selector: 'app-publicidad-precio',
  templateUrl: './publicidad-precio.component.html',
  styleUrls: ['./publicidad-precio.component.scss']
})
export class PublicidadPrecioComponent implements OnInit {
  data = inject<PublicidadPrecio>(MAT_DIALOG_DATA, { optional: true });
  private _formBuilder = inject(FormBuilder);
  _dialogRef = inject<MatDialogRef<PublicidadPrecioComponent>>(MatDialogRef);
  private _publicidadPrecioService = inject(PublicidadPrecioService);
  private _publicidadSeccionService = inject(PublicidadSeccionesService);
  private _publicidadTipoService = inject(PublicidadTipoService);
  private _servicioService = inject(ServiciosService);
  private _snackBar = inject(MatSnackBar);


  public priceForm!: FormGroup;
  public seccionList!: PublicidadSeccion[];
  public typeList!: PublicidadTipo[];
  public filteredSeccion!: Observable < PublicidadSeccion[] >;
  public filteredType!: Observable < PublicidadTipo[] >;
  public new = true;
  public updated = false;

  public fields : object[] = [
      {   field: 'id',            alias: 'Id del Registro' },
      {   field: 'dias',          alias: 'Dias' },
      {   field: 'seccion',       alias: 'Seccion' },
      {   field: 'tipo',          alias: 'Tipo' },
      {   field: 'monto',         alias: 'Monto' },
      {   field: 'usuario',       alias: 'Usuario' },
      {   field: 'estatus',       alias: 'Estatus' },
  ];
  public title = 'Nueva Seccion Publicitaria';

  ngOnInit(): void {
    this.createForm();
    console.log('Data Insertada:', this.data);
    if (this.data !== null) {
      this.new = false;
      this.title = 'Editar Seccion';
      this.setValuesForm(this.data);
    }


    this._publicidadSeccionService.list().subscribe((res) => {
      this.seccionList = res.data as PublicidadSeccion[];
      this.filteredSeccion = this.priceForm.get('seccion')!.valueChanges.pipe(startWith(''), map(value => (typeof value === 'string' ? value : value.caption)), map(menu => (menu ? this._filterSeccion(menu) : this.seccionList.slice())),);
      console.log('Pages List:', this.seccionList);
    });

    this._publicidadTipoService.list().subscribe((res) => {
      this.typeList = res.data as PublicidadTipo[];
      this.filteredType = this.priceForm.get('tipo')!.valueChanges.pipe(startWith(''), map(value => (typeof value === 'string' ? value : value.caption)), map(menu => (menu ? this._filterType(menu) : this.typeList.slice())),);
      console.log('Pages List:', this.seccionList);
    });
    console.log('Seccion Nueva:', this.new);
  }

  displayFnSeccion(seccion : PublicidadSeccion): string {
    console.log('displayfnPadre return ', seccion && seccion.seccion ? seccion.seccion : '');
    return seccion && seccion.seccion ? seccion.seccion : '';
  }

  displayFnType(type : PublicidadTipo): string {
    console.log('displayfnPadre return ', type && type.tpublicidad ? type.tpublicidad : '');
    return type && type.tpublicidad ? type.tpublicidad : '';
  }

  private _filterSeccion(filtroSeccion : string): PublicidadSeccion[]{
    console.log('filter:', filtroSeccion);
    const filterValue = filtroSeccion.toLowerCase();
    return this.seccionList.filter(option => option.seccion.toLowerCase().includes(filterValue));
  }

  private _filterType(filtroType : string): PublicidadTipo[]{
    console.log('filter:', filtroType);
    const filterValue = filtroType.toLowerCase();
    return this.typeList.filter(option => option.tpublicidad.toLowerCase().includes(filterValue));
  }

  setValuesForm(data: PublicidadPrecio) {
    this.priceForm.get('id')!.setValue(data.id);
    this.priceForm.get('dias')!.setValue(data.dias);
    this.priceForm.get('seccion')!.setValue(data.seccion);
    this.priceForm.get('tipo')!.setValue(data.tipo);
    this.priceForm.get('monto')!.setValue(data.monto);
    this.priceForm.get('estatus')!.setValue(Number(data.estatus) == 1 ? true : false);
  }

  createForm() {
      this.priceForm = this._formBuilder.group({
          id: [{ value: '', disabled: !this.new}, Validators.required],
          dias: ['', [Validators.required, Validators.min(15)]],
          seccion: ['', [Validators.required]],
          tipo: ['', [Validators.required]],
          monto: [0, [Validators.required, Validators.min(0)]],
          estatus: [true, Validators.required]
      })
  }

  addPage() {
        this.priceForm.get('id')!.setValidators(null);
        this.priceForm.get('id')!.setErrors(null);
        this.save();
  }

  save() {
    if (this.priceForm.valid) {
        const raw = this.priceForm.getRawValue();
        const payload: Record<string, unknown> = {
            dias: Number(raw.dias),
            monto: Number(raw.monto),
            idpseccion: typeof raw.seccion === 'object' ? raw.seccion.id : raw.seccion,
            idtpublicidad: typeof raw.tipo === 'object' ? raw.tipo.id : raw.tipo,
            estatus: raw.estatus ? 1 : 0,
        };
        if (raw.id) payload.id = Number(raw.id);
        this._publicidadPrecioService.save(payload, this.new).subscribe( (res) => {
            if (res.success === true) {
                this.openSnackBar(res.message, 'snack-bar-done');
                this.priceForm.get('id')?.setValue(res.data.id);
                this._dialogRef.close({'result': true, 'data': res.data});
            } else {
                this.openSnackBar(res.message, 'snack-bar-error');
            }
        })
    } else {
        const errors = calculateErrors(this.priceForm, this.fields);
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
