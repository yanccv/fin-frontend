import { Component, OnDestroy, OnInit, inject, input } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '@servicios/auth.service';
import { environment } from '@entornos/environment';
import { MatSnackBar } from '@angular/material/snack-bar';
import { SnackBarComponent } from '@componentes/common/snack-bar/snack-bar.component';
import { calculateErrors } from 'src/app/utils/get-error-validators';
import { Router } from '@angular/router';
import { MatDialogRef } from '@angular/material/dialog';
import { UniversityCourseRegisterComponent } from '@componentes/university/university-course-register/university-course-register.component';
import { isBrowser, safeLocalStorage } from '@utils/platform';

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
  selector: 'app-sign-in',
  templateUrl: './sign-in.component.html',
  styleUrls: ['./sign-in.component.scss'],
})
export class SignInComponent implements OnInit, OnDestroy {
  private formBuilder = inject(FormBuilder);
  private _authService = inject(AuthService);
  private _snackBar = inject(MatSnackBar);
  private _router = inject(Router);
  dialogRef = inject<MatDialogRef<UniversityCourseRegisterComponent>>(MatDialogRef, { optional: true });

  dialog = input(false);
  session = input<object>({});
  public loginForm: FormGroup = new FormGroup({});
  public siteKey: string = environment.captcha.siteKey ?? environment.captcha.key;
  public captchaAction: string = 'login';
  public captchaEnabled: boolean = !!environment.captcha.enable;
  public captchaEnterprise: boolean = !!environment.captcha.enterprise;
  hide = true;
  public fields: object[] = [
    { field:'email', alias:'Email'},
    { field:'pass' , alias:'Clave' },
  ];
  private captchaScriptId = 'recaptcha-enterprise-script';

  constructor() {
    if (this._authService.loggedInUserValue !== false) {
      if (this.dialog() === false) {
        this._router.navigateByUrl('/dashboard');
      } else {
        this._router.navigateByUrl('/dashboard/usuarios/payment-pending');
      }
    }
  }

  ngOnInit(): void {
    this.loginForm = this.formBuilder.group({
      email: ['', [
        Validators.required,
        Validators.minLength(3),
        Validators.maxLength(70),
        Validators.pattern("^[a-z0-9!#$%&'*+/=?^_`{|}~.-]+@[a-zA-Z0-9]([a-zA-Z0-9-]*[a-zA-Z0-9])?(.[a-zA-Z0-9]([a-zA-Z0-9-]*[a-zA-Z0-9])?)*$")
      ]],
      pass:  ['', [Validators.required, Validators.minLength(8), Validators.maxLength(20)]],
    });
    if (isBrowser() && this.captchaEnabled && this.captchaEnterprise) {
      this.loadEnterpriseScript();
    }
  }

  ngOnDestroy(): void {
    if (isBrowser() && this.captchaEnterprise) {
      document.getElementById(this.captchaScriptId)?.remove();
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

  async login() {
    if (!this.loginForm.valid) {
      const errors = calculateErrors(this.loginForm, this.fields);
      this.openSnackBar(errors.map(error => error.message), 'snack-bar-error');
      return;
    }

    try {
      const captcha = await this.getCaptchaToken();
      this._authService.signIn(
        this.loginForm.controls.email.value,
        this.loginForm.controls.pass.value,
        captcha
      ).subscribe({
        next: (data) => {
          if (data.success) {
            if (this.dialog()) {
              this.dialogRef?.close();
            }
            if (this.dialog() === false) {
              this._router.navigate(['dashboard']);
            } else {
              safeLocalStorage.setItem('subscribe', JSON.stringify(this.session()));
              this._router.navigate(['dashboard/usuarios/payment-pending']);
            }
          } else {
            this.openSnackBar(data.message, 'snack-bar-error');
          }
        },
        error: () => this.openSnackBar(['No se pudo iniciar sesión'], 'snack-bar-error')
      });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'No se pudo validar el captcha';
      this.openSnackBar([message], 'snack-bar-error');
    }
  }

  openSnackBar(message: string[] | string | undefined, classcss: string) {
    this._snackBar.openFromComponent(SnackBarComponent, {
      duration: 5000,
      data: message,
      panelClass: [classcss],
    });
  }

  getErrorMessage() {
    if (this.loginForm.controls.email.hasError('required')) {
      return 'You must enter a value';
    }
    return this.loginForm.controls.email.hasError('email') ? 'Not a valid email' : '';
  }

}
