import { Component, OnDestroy, OnInit, inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { SnackBarComponent } from '@componentes/common/snack-bar/snack-bar.component';
import { environment } from '@entornos/environment';
import { ContactService } from '@servicios/contact.service';
import { calculateErrors } from '@utils/get-error-validators';
import { isBrowser } from '@utils/platform';

declare global {
  interface Window {
    grecaptcha?: {
      enterprise?: {
        ready: (cb: () => void) => void;
        execute: (siteKey: string, options: { action: string }) => Promise<string>;
      };
    };
  }
}

@Component({
  selector: 'app-fin-contact',
  templateUrl: './fin-contact.component.html',
  styleUrls: ['./fin-contact.component.scss']
})
export class FinContactComponent implements OnInit, OnDestroy {
    private formBuilder = inject(FormBuilder);
    private _snackBar = inject(MatSnackBar);
    private contactService = inject(ContactService);

    public contactForm!: FormGroup;
    public fields: object[] = [
        {field: 'nombre',  alias: 'Nombre',             message: 'Solo se aceptan letras'},
        {field: 'correo',  alias: 'Correo Electronico', message: 'Ejemplo valido: usuario@dominio.com'},
        {field: 'phone',   alias: 'Telefono',           message: 'Ejemplo de un Telefono Valido (058)999-99-99'},
        {field: 'mensaje', alias: 'Mensaje',            message: 'Solo se aceptan caracteres alphabeticos'},
    ];
    public siteKey: string = environment.captcha.siteKey ?? environment.captcha.key;
    public captchaAction: string = 'contact';
    public captchaEnabled: boolean = !!environment.captcha.enable;
    public captchaEnterprise: boolean = !!environment.captcha.enterprise;
    public buttonSend = 'Enviar';
    public sending = false;
    private captchaScriptId = 'recaptcha-enterprise-script';

    isBrowser() { return isBrowser(); }

    ngOnInit(): void {
        this.contactForm = this.formBuilder.group({
            nombre: ['', [Validators.required, Validators.pattern("^[a-zA-ZáéíóúñÑüÜ ]+$")]],
            correo: ['', [
                Validators.required,
                Validators.pattern("^[a-zA-Z0-9._-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\\.[A-Za-z0-9]+)(?:\\.[A-Za-z0-9]+)?$")
            ]],
            phone: ['', [Validators.required, Validators.pattern("[0-9()+-]{7,17}")]],
            mensaje: ['', [
              Validators.required,
              Validators.minLength(15),
              Validators.maxLength(200),
              Validators.pattern("^[a-zA-Z0-9áéíóúÁÉÍÓÚñÑüÜ ]+$")
            ]],
        });
        if (this.isBrowser() && this.captchaEnabled && this.captchaEnterprise) {
            this.loadEnterpriseScript();
        }
    }

    ngOnDestroy(): void {
        if (this.isBrowser() && this.captchaEnterprise) {
            const script = document.getElementById(this.captchaScriptId);
            script?.remove();
        }
    }

    private loadEnterpriseScript(): void {
        if (document.getElementById(this.captchaScriptId)) return;
        const script = document.createElement('script');
        script.id = this.captchaScriptId;
        script.src = `https://www.google.com/recaptcha/enterprise.js?render=${encodeURIComponent(this.siteKey)}`;
        script.async = true;
        script.defer = true;
        document.head.appendChild(script);
    }

    private waitForEnterprise(timeoutMs = 5000): Promise<NonNullable<NonNullable<Window['grecaptcha']>['enterprise']>> {
        return new Promise((resolve, reject) => {
            const started = Date.now();
            const check = () => {
                const enterprise = window.grecaptcha?.enterprise;
                if (enterprise) { resolve(enterprise); return; }
                if (Date.now() - started > timeoutMs) { reject(new Error('reCAPTCHA Enterprise no está disponible')); return; }
                setTimeout(check, 100);
            };
            check();
        });
    }

    private async getCaptchaToken(): Promise<string> {
        if (!this.captchaEnabled || !this.captchaEnterprise) return '';
        this.loadEnterpriseScript();
        const grecaptcha = await this.waitForEnterprise();
        return new Promise<string>((resolve, reject) => {
            grecaptcha.ready(() => {
                grecaptcha.execute(this.siteKey, { action: this.captchaAction })
                    .then(resolve)
                    .catch(() => reject(new Error('No se pudo validar el captcha')));
            });
        });
    }

    async save() {
        if (!this.contactForm.valid) {
            const errors = calculateErrors(this.contactForm, this.fields);
            this.openSnackBar(errors.map(error => error.message), 'snack-bar-error');
            return;
        }

        this.buttonSend = 'Enviando';
        this.sending = true;
        try {
            const captcha = await this.getCaptchaToken();
            const data = {
                nombres: this.contactForm.value.nombre,
                correo: this.contactForm.value.correo,
                telefono: this.contactForm.value.phone,
                mensaje: this.contactForm.value.mensaje,
                captcha,
            };
            this.contactService.sendMail(data).subscribe({
                next: (res) => {
                    if (res.success === true) {
                      this.openSnackBar(res.message, 'snack-bar-done');
                      this.contactForm.reset();
                    } else {
                      this.openSnackBar(res.message ?? res.error ?? 'No se pudo enviar el mensaje', 'snack-bar-error');
                    }
                    this.buttonSend = 'Enviar';
                    this.sending = false;
                },
                error: () => {
                    this.openSnackBar('No se pudo enviar el mensaje', 'snack-bar-error');
                    this.buttonSend = 'Enviar';
                    this.sending = false;
                }
            });
        } catch (err) {
            const message = err instanceof Error ? err.message : 'No se pudo validar el captcha';
            this.openSnackBar(message, 'snack-bar-error');
            this.buttonSend = 'Enviar';
            this.sending = false;
        }
    }

    openSnackBar(message : unknown, classcss : string) {
    this._snackBar.openFromComponent(SnackBarComponent, {
        duration: 5000,
        data: message,
        panelClass: [classcss]
    });
  }

}
