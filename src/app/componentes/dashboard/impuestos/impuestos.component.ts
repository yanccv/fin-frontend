import { Component, OnInit } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { calculateErrors } from 'src/app/utils/get-error-validators';
import { Observable } from 'rxjs';
import { Impuesto } from 'src/app/interfaces/impuesto/impuesto';
import { ImpuestosService } from '@servicios/impuestos.service';
import { SnackBarComponent } from '../../common/snack-bar/snack-bar.component';

@Component({
  selector: 'app-impuestos',
  templateUrl: './impuestos.component.html',
  styleUrls: ['./impuestos.component.scss']
})
export class ImpuestosComponent implements OnInit {

  public impuestoForm!: UntypedFormGroup;
  public hide = true;
  public filteredPaises!: Observable<Impuesto[]>;
  public impuestoInfo!: Impuesto;

  public fields: Array<Object> = [
    {field:'id', alias:  'Id' },
    {field:'description', alias: 'Descripcion' },
    {field:'tasa', alias: 'Tasa' },
  ];

  constructor(private formBuilder: UntypedFormBuilder,
    private _snackBar: MatSnackBar,
    private _impuestos: ImpuestosService
    ) { }

  ngOnInit(): void {

    this.impuestoForm = this.formBuilder.group({
      // Datos Personales
      id: [''],
      description: ['', [Validators.required, Validators.minLength(3)] ],
      tasa: ['0.00', [Validators.required,Validators.pattern("^[0-9\.]{1,5}$")]],
    });
  }


  /**
   * Invoca la creacion del FormData y al Servicio para el guardado de la informacion
   */
  save() {
    if (!this.impuestoForm.valid) {
      let errors = calculateErrors(this.impuestoForm, this.fields);
      let message:Array<Object> = errors.map(error => error.message);
      if (message.length > 4) {
        message = ['Hay Muchos Campos <strong>Vacios o Invalidos</strong>'];
      }
      this.openSnackBar(message, 'snack-bar-error');
    } else {
      this._impuestos.add(this.impuestoForm.value).subscribe( (data) => {
        if (data.success) {
          this.openSnackBar(data.message, 'snack-bar-done');
          this.impuestoForm.reset();
          console.log('Bien', data);
        } else {
          this.openSnackBar([data.message], 'snack-bar-error');
          console.log('Mal', data);
        }
      })
    }
    // console.log(this.enteForm.value);

  }

  /**
   * @param message array con los mensajes que se quieren mostrar
   * @param classcss info|error
   */
  openSnackBar(message: Array<Object>, classcss: string) {
    this._snackBar.openFromComponent(SnackBarComponent, {
      duration: 5000,
      data: message,
      panelClass: [classcss],
    });
  }

}
