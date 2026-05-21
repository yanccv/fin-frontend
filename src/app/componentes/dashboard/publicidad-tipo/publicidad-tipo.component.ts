import { Component, Inject, OnInit, Optional } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { PublicidadTipo } from '@interfaces/publicity/publicidad-tipo';
import { SnackBarComponent } from '../../common/snack-bar/snack-bar.component';
import { MatSnackBar } from '@angular/material/snack-bar';
import { calculateErrors } from 'src/app/utils/get-error-validators';
import { PublicidadTipoService } from '@servicios/publicidad-tipo.service';
import { Servicio } from '@interfaces/servicio/servicio';
import { ServiciosService } from '@servicios/servicios.service';
import { Observable } from 'rxjs';
import { map, startWith } from 'rxjs/operators';



@Component({
  selector: 'app-publicidad-tipo',
  templateUrl: './publicidad-tipo.component.html',
  styleUrls: ['./publicidad-tipo.component.scss']
})
export class PublicidadTipoComponent implements OnInit {

public publicidadTipoForm!: UntypedFormGroup;
    public new: boolean = true;
    public updated: boolean = false;
      public serviceList!: Servicio[];
      public filteredService!: Observable < Servicio[] >;
    public fields : Array < Object > = [
        {   field: 'id',            alias: 'Id del Registro' },
        {   field: 'tpublicidad',   alias: 'Tipo de Publicidad' },
        {   field: 'maxfiles',      alias: 'Maximo de Archivos' },
        {   field: 'maxwidth',      alias: 'Ancho Maximo' },
        {   field: 'maxweightmb',   alias: 'Peso Maximo' },
        {   field: 'maxheight',     alias: 'Alto Maximo' },
        {   field: 'estatus',       alias: 'Estatus' },
    ];

  constructor(
    @Optional() @Inject(MAT_DIALOG_DATA) public data: PublicidadTipo,
            private _formBuilder: UntypedFormBuilder,
            public _dialogRef: MatDialogRef<PublicidadTipoComponent>,
            private _publicidadTipoService: PublicidadTipoService,
            private _servicioService: ServiciosService,
            private _snackBar : MatSnackBar,
  ) {
    this.createForm();
  }

  ngOnInit(): void {
    if (this.data !== null) {
      this.new = false;
      this.setValuesForm(this.data);
    }
    console.log('Tipo de Publicidad Nuevo:', this.new);
    this._servicioService.list().subscribe((res) => {
      this.serviceList = <Servicio[]>res.data;
      this.filteredService = this.publicidadTipoForm.get('servicio')!.valueChanges.pipe(startWith(''), map(value => (typeof value === 'string' ? value : value.caption)), map(menu => (menu ? this._filterService(menu) : this.serviceList.slice())),);
      console.log('Pages List:', this.serviceList);
    });
  }

  displayFnService(service : Servicio): string {
    console.log('displayfnPadre return ', service && service.servicio ? service.servicio : '');
    return service && service.servicio ? service.servicio : '';
  }

  private _filterService(filtroService : string): Servicio[]{
    console.log('filter:', filtroService);
    const filterValue = filtroService.toLowerCase();
    return this.serviceList.filter(option => option.servicio.toLowerCase().includes(filterValue));
  }

  setValuesForm(data: PublicidadTipo) {
      this.publicidadTipoForm.get('id')!.setValue(data.id);
      this.publicidadTipoForm.get('tpublicidad')!.setValue(data.tpublicidad);
      this.publicidadTipoForm.get('maxfiles')!.setValue(data.maxfiles);
      this.publicidadTipoForm.get('maxwidth')!.setValue(data.maxwidth);
      this.publicidadTipoForm.get('maxweightmb')!.setValue(data.maxweightmb);
      this.publicidadTipoForm.get('maxheight')!.setValue(data.maxheight);
      this.publicidadTipoForm.get('servicio')!.setValue(data.servicio);
      this.publicidadTipoForm.get('estatus')!.setValue(Number(data.estatus) == 1 ? true : false);
  }

  createForm() {
      this.publicidadTipoForm = this._formBuilder.group({
          id: [{ value: '', disabled: !this.new}, Validators.required],
          tpublicidad: ['', [Validators.required, Validators.minLength(4), Validators.maxLength(150), Validators.pattern('^[a-zA-ZáéíóúñÑÁÉÍÓÚ ]+$')]],
          maxfiles: ['', [Validators.required, Validators.min(1), Validators.max(10)]],
          maxwidth: ['', [Validators.required, Validators.min(100), Validators.max(2000)]],
          maxweightmb: ['', [Validators.required, Validators.min(1), Validators.max(100)]],
          maxheight: ['', [Validators.required, Validators.min(100), Validators.max(2000)]],
          servicio: ['', [Validators.required]],
          estatus: [false, Validators.required]
      })
  }

  public addPublicidadTipo(): void {
        this.publicidadTipoForm.get('id')!.setValidators(null);
        this.publicidadTipoForm.get('id')!.setErrors(null);
        this.save();
  }

  save() {
    if (this.publicidadTipoForm.valid) {
        this._publicidadTipoService.save(this.publicidadTipoForm.value, this.new).subscribe( (res) => {
            if (res.success === true) {
                // this.updated = true;
                this.openSnackBar(res.message, 'snack-bar-done');
                this.publicidadTipoForm.get('id')?.setValue(res.data.id);
                this._dialogRef.close({'result': true, 'data': res.data});
            } else {
                this.openSnackBar(res.message, 'snack-bar-error');
            }
        })
    } else {
        const errors = calculateErrors(this.publicidadTipoForm, this.fields);
        const message: Array<object> = errors.map((error: any) => error.message);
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
  public openSnackBar(message: Array<object>, classcss: string): void {
        this._snackBar.openFromComponent(SnackBarComponent, {
            duration: 5000,
            data: message,
            panelClass: [classcss]
        });
    }


}
