import { Component, OnInit, inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { SnackBarComponent } from '@componentes/common/snack-bar/snack-bar.component';
import { environment } from '@entornos/environment';
import { ContactService } from '@servicios/contact.service';
import { calculateErrors } from '@utils/get-error-validators';
import { isBrowser } from '@utils/platform';

@Component({
  selector: 'app-fin-contact',
  templateUrl: './fin-contact.component.html',
  styleUrls: ['./fin-contact.component.scss']
})
export class FinContactComponent implements OnInit {
    private formBuilder = inject(FormBuilder);
    private _snackBar = inject(MatSnackBar);
    private contactService = inject(ContactService);


    public contactForm!: FormGroup;
    public fields: object[] = [
        {field: 'nombre',               alias: 'Nombre',                message: 'Solo se aceptan letras'},
        {field: 'correo',               alias: 'Correo Electronico',    message: 'Ejemplo valido: usuario@dominio.com'},
        {field: 'phone',                alias: 'Telefono',              message: 'Ejemplo de un Telefono Valido (058)999-99-99'},
        {field: 'mensaje',              alias: 'Mensaje',               message: 'Solo se aceptan caracteres alphabeticos'},
        {field: 'recaptchaReactive',    alias: 'Captcha',               message: 'Resuelve el captcha'},
    ];
    protected _keyForm!: string;
    public siteKey: string = environment.captcha.key;
    public buttonSend = 'Enviar';
    public sending= false;

    isBrowser() { return isBrowser(); }

    ngOnInit(): void {
        this.contactForm = this.formBuilder.group({
            nombre: ['', [
              Validators.required,
              Validators.pattern("^[a-zA-ZáéíóúñÑüÜ ]+$")
            ]],
            correo: ['', [
                Validators.required,
                Validators.pattern("^[a-zA-Z0-9._-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\\.[A-Za-z0-9]+)(?:\\.[A-Za-z0-9]+)?$")
            ]],
            phone: ['', [
              Validators.required,
              Validators.pattern("[0-9()+-]{7,17}")
            ]],
            mensaje: ['', [
              Validators.required,
              Validators.minLength(15),
              Validators.maxLength(200),
              Validators.pattern("^[a-zA-Z0-9áéíóúÁÉÍÓÚñÑüÜ ]+$")
            ]],
            recaptchaReactive: ['', Validators.required],
            // recaptchaReactive: ['', Validators.required],
        });
    }


    /**
     * Procesa la peticion de enviar el formulario de contacto
     * Valida la entrada
     * llama al servicio que envia a la api, muestra la respuesta de la api
     */
    save() {
        if (this.contactForm.valid) {
            this.buttonSend = 'Enviando';
            this.sending = true;
            const data = {
                nombres: this.contactForm.value.nombre,
                correo: this.contactForm.value.correo,
                telefono: this.contactForm.value.phone,
                mensaje: this.contactForm.value.mensaje,
                captcha: this.contactForm.value.recaptchaReactive,
            };
            this.contactService.sendMail(data).subscribe( (res) => {
                if (res.success === true) {
                  this.openSnackBar(res.message, 'snack-bar-done');
                  this.contactForm.reset();
                } else {
                  if (typeof res.message !== 'undefined') {
                    this.openSnackBar(res.message, 'snack-bar-error');
                  } else if (typeof res.error !== 'undefined') {
                    this.openSnackBar(res.error, 'snack-bar-error');
                  }
                }
                this.buttonSend = 'Enviar';
                this.sending = false;
            });
        } else {
            const errors = calculateErrors(this.contactForm, this.fields);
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
