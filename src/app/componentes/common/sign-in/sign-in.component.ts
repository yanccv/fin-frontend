import { Component, input, OnInit, ViewChild, inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '@servicios/auth.service';
import { environment } from '@entornos/environment';
import { MatSnackBar } from '@angular/material/snack-bar';
import { SnackBarComponent } from '@componentes/common/snack-bar/snack-bar.component';
// import { CustonValidator } from '../../../utils/custon-validators';
import { calculateErrors } from 'src/app/utils/get-error-validators';
import { Router } from '@angular/router';
import { MatDialogRef } from '@angular/material/dialog';
import { UniversityCourseRegisterComponent } from '@componentes/university/university-course-register/university-course-register.component';
import { RecaptchaComponent } from 'ng-recaptcha';
import { safeLocalStorage } from '@utils/platform';


@Component({
  selector: 'app-sign-in',
  templateUrl: './sign-in.component.html',
  styleUrls: ['./sign-in.component.scss'],
})
export class SignInComponent implements OnInit {
  private formBuilder = inject(FormBuilder);
  private _authService = inject(AuthService);
  private _snackBar = inject(MatSnackBar);
  private _router = inject(Router);
  dialogRef = inject<MatDialogRef<UniversityCourseRegisterComponent>>(MatDialogRef, { optional: true });


  dialog = input(false);
  session = input<object>({});
  public loginForm: FormGroup = new FormGroup({});
  public siteKey: string = environment.captcha.key;
  hide = true;
  public fields: object[] = [
    { field:'email', alias:'Email'},
    { field:'pass' , alias:'Clave' },
    { field:'recaptchaReactive', alias:'Captcha', message: 'Debe resolverse para continuar' },
  ];

  @ViewChild('captchaRef') captchaRef!: RecaptchaComponent;

  constructor() {
    console.log({'DataSessionIn: ': this.session()});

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
      pass:  ['', [
        Validators.required,
        Validators.minLength(8),
        Validators.maxLength(20),
      ]],
      recaptchaReactive:['', environment.captcha.enable ? Validators.required: []]
    });
  }



  login() {
    console.log('Click Button Login');
    if (this.loginForm.valid) {
      this._authService.signIn(
        this.loginForm.controls.email.value,
        this.loginForm.controls.pass.value,
        this.loginForm.controls.recaptchaReactive.value
      )
      .subscribe(
        data => {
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
            console.log('Logueo Correctamente');
          } else {
            this.openSnackBar(data.message, 'snack-bar-error');
          }
          this.captchaRef.reset(); // Reset captcha on success or failure
        },
        error => {
          console.log(error);
          this.captchaRef.reset(); // Reset captcha on error
        }
      );
    } else {
      const errors = calculateErrors(this.loginForm, this.fields);
      const message = errors.map(error => error.message);
      this.openSnackBar(message, 'snack-bar-error');
      this.captchaRef.reset(); // Reset captcha if form is invalid
    }
  }

  openSnackBar(message: string[] | undefined, classcss: string) {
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
