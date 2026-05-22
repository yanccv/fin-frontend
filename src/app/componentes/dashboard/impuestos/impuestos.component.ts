import { Component, OnInit, inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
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
  private formBuilder = inject(FormBuilder);
  private _snackBar = inject(MatSnackBar);
  private _impuestos = inject(ImpuestosService);


  public impuestoForm!: FormGroup;
  public hide = true;
  public filteredPaises!: Observable<Impuesto[]>;
  public impuestoInfo!: Impuesto;

  public fields: object[] = [
    {field:'id', alias:  'Id' },
    {field:'description', alias: 'Descripcion' },
    {field:'tasa', alias: 'Tasa' },
  ];

  ngOnInit(): void {

    this.impuestoForm = this.formBuilder.group({
      // Datos Personales
      id: [''],
      description: ['', [Validators.required, Validators.minLength(3)] ],
      tasa: ['0.00', [Validators.required,Validators.pattern("^[0-9.]{1,5}$")]],
    });
  }


  /**
   * Invoca la creacion del FormData y al Servicio para el guardado de la informacion
   */
  save() {
    if (!this.impuestoForm.valid) {
      const errors = calculateErrors(this.impuestoForm, this.fields);
      let message = errors.map(error => error.message);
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
  openSnackBar(message: unknown, classcss: string) {
    this._snackBar.openFromComponent(SnackBarComponent, {
      duration: 5000,
      data: message,
      panelClass: [classcss],
    });
  }

}
