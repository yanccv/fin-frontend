import { Component, OnInit, inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { SnackBarComponent } from '@componentes/common/snack-bar/snack-bar.component';
import { environment } from '@entornos/environment';
import { SuscripcionesService } from '@servicios/suscripciones.service';
import { calculateErrors } from 'src/app/utils/get-error-validators';
import { isBrowser } from '@utils/platform';

@Component({
    selector: 'app-fin-subscribe',
    templateUrl: './fin-subscribe.component.html',
    styleUrls: ['./fin-subscribe.component.scss']
})
export class FinSubscribeComponent implements OnInit {
    private formBuilder = inject(FormBuilder);
    private _snackBar = inject(MatSnackBar);
    private suscripcionesService = inject(SuscripcionesService);

    public subscribeForm!: FormGroup;
    public fields: object[] = [
        {field: 'correo', alias: 'Correo Electronico',  message: 'Ejemplo valido: usuario@dominio.com'},
        {field: 'recaptchaReactive' , alias: 'Captcha',  message: 'Resuelve el captcha' },
    ];
    public siteKey: string = environment.captcha.siteKey ?? environment.captcha.key;
    public captchaEnabled: boolean = !!environment.captcha.enable;
    public submitting = false;

    isBrowser() { return isBrowser(); }

    ngOnInit(): void {
        this.subscribeForm = this.formBuilder.group({
            correo: ['', [
                Validators.required,
                Validators.pattern("^[a-zA-Z0-9._-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\\.[A-Za-z0-9]+)(?:\\.[A-Za-z0-9]+)?$")
            ]],
            recaptchaReactive: [this.captchaEnabled ? '' : 'disabled', this.captchaEnabled ? Validators.required : []],
        });
    }

    save() {
        if (this.subscribeForm.valid) {
            this.submitting = true;
            const data = {
                correo: this.subscribeForm.value.correo,
                captcha: this.captchaEnabled ? this.subscribeForm.value.recaptchaReactive : '',
            };
            this.suscripcionesService.registerMail(data).subscribe({
                next: (res) => {
                    this.submitting = false;
                    if (res.success !== true) {
                      this.openSnackBar(res.message, 'snack-bar-error');
                    } else {
                      this.openSnackBar(res.message, 'snack-bar-done');
                      this.subscribeForm.reset();
                    }
                },
                error: () => {
                    this.submitting = false;
                    this.openSnackBar('No se pudo completar la suscripción', 'snack-bar-error');
                }
            });
        } else {
            const errors = calculateErrors(this.subscribeForm, this.fields);
            const message = errors.map(error => error.message);
            this.openSnackBar(message, 'snack-bar-error');
        }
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
