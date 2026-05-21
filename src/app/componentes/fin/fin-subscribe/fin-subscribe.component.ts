import { Component, OnInit } from '@angular/core';
import { UntypedFormBuilder, FormControl, UntypedFormGroup, Validators } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { SnackBarComponent } from '@componentes/common/snack-bar/snack-bar.component';
import { environment } from '@entornos/environment';
import { SuscripcionesService } from '@servicios/suscripciones.service';
import { calculateErrors } from 'src/app/utils/get-error-validators';

@Component({
    selector: 'app-fin-subscribe',
    templateUrl: './fin-subscribe.component.html',
    styleUrls: ['./fin-subscribe.component.scss']
})
export class FinSubscribeComponent implements OnInit {
    // public correo = new FormControl();
    public subscribeForm!: UntypedFormGroup;
    public fields: Array<Object> = [
        {field: 'correo', alias: 'Correo Electronico',  message: 'Ejemplo valido: usuario@dominio.com'},
        {field: 'recaptchaReactive' , alias: 'Captcha',  message: 'Resuelve el captcha' },
    ];
    protected _keyForm!: string;
    public siteKey: string = environment.captcha.key;
    constructor(
        private formBuilder: UntypedFormBuilder,
        private _snackBar: MatSnackBar,
        private suscripcionesService: SuscripcionesService
    ) { }

    ngOnInit(): void {
        this.subscribeForm = this.formBuilder.group({
            correo: ['', [
                Validators.required,
                Validators.pattern("^[a-zA-Z0-9._-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\\.[A-Za-z0-9]+)(?:\\.[A-Za-z0-9]+)?$")
            ]],
            recaptchaReactive: ['', Validators.required],
        });
    }

    save() {
        if (this.subscribeForm.valid) {
            this.suscripcionesService.registerMail(this.subscribeForm.value).subscribe( (res) => {
                if (res.success !== true) {
                  this.openSnackBar(res.message, 'snack-bar-error');
                } else {
                  this.openSnackBar(res.message, 'snack-bar-done');
                }
                console.log({"retorno": res});

            });
        } else {
            console.log('Correo Invalido');
            console.log(this.subscribeForm.value);
            let errors = calculateErrors(this.subscribeForm, this.fields);
            let message:Array<Object> = errors.map(error => error.message);
            this.openSnackBar(message, 'snack-bar-error');
        }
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
