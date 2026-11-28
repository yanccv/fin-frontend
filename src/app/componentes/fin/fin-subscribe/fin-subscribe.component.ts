import { Component, OnDestroy, OnInit, inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { SnackBarComponent } from '@componentes/common/snack-bar/snack-bar.component';
import { environment } from '@entornos/environment';
import { SuscripcionesService } from '@servicios/suscripciones.service';
import { calculateErrors } from 'src/app/utils/get-error-validators';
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
    selector: 'app-fin-subscribe',
    templateUrl: './fin-subscribe.component.html',
    styleUrls: ['./fin-subscribe.component.scss']
})
export class FinSubscribeComponent implements OnInit, OnDestroy {
    private formBuilder = inject(FormBuilder);
    private _snackBar = inject(MatSnackBar);
    private suscripcionesService = inject(SuscripcionesService);

    public subscribeForm!: FormGroup;
    public fields: object[] = [
        {field: 'correo', alias: 'Correo Electronico',  message: 'Ejemplo valido: usuario@dominio.com'},
    ];
    public siteKey: string = environment.captcha.siteKey ?? environment.captcha.key;
    public captchaAction: string = environment.captcha.action ?? 'subscribe';
    public captchaEnabled: boolean = !!environment.captcha.enable;
    public captchaEnterprise: boolean = !!environment.captcha.enterprise;
    public submitting = false;
    private captchaScriptId = 'recaptcha-enterprise-script';

    isBrowser() { return isBrowser(); }

    ngOnInit(): void {
        this.subscribeForm = this.formBuilder.group({
            correo: ['', [
                Validators.required,
                Validators.pattern("^[a-zA-Z0-9._-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\\.[A-Za-z0-9]+)(?:\\.[A-Za-z0-9]+)?$")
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
            document.querySelectorAll('.grecaptcha-badge').forEach((el) => el.remove());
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

    private waitForEnterprise(timeoutMs = 5000): Promise<NonNullable<Window['grecaptcha']>['enterprise']> {
        return new Promise((resolve, reject) => {
            const started = Date.now();
            const check = () => {
                const enterprise = window.grecaptcha?.enterprise;
                if (enterprise) {
                    resolve(enterprise);
                    return;
                }
                if (Date.now() - started > timeoutMs) {
                    reject(new Error('reCAPTCHA Enterprise no está disponible'));
                    return;
                }
                setTimeout(check, 100);
            };
            check();
        });
    }

    private async getCaptchaToken(): Promise<string> {
        if (!this.captchaEnabled) return '';
        if (!this.captchaEnterprise) return '';
        this.loadEnterpriseScript();
        const grecaptcha = await this.waitForEnterprise();
        return new Promise<string>((resolve, reject) => {
            grecaptcha.ready(async () => {
                try {
                    const token = await grecaptcha.execute(this.siteKey, { action: this.captchaAction });
                    resolve(token);
                } catch {
                    reject(new Error('No se pudo validar el captcha'));
                }
            });
        });
    }

    async save() {
        if (!this.subscribeForm.valid) {
            const errors = calculateErrors(this.subscribeForm, this.fields);
            const message = errors.map(error => error.message);
            this.openSnackBar(message, 'snack-bar-error');
            return;
        }

        this.submitting = true;
        try {
            const captcha = await this.getCaptchaToken();
            const data = {
                correo: this.subscribeForm.value.correo,
                captcha,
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
        } catch (err) {
            this.submitting = false;
            const message = err instanceof Error ? err.message : 'No se pudo validar el captcha';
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
