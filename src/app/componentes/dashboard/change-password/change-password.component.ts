import { Component, OnInit, inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators} from '@angular/forms';
import { Router } from '@angular/router';

import { UsuariosService } from '@servicios/usuarios.service';

import { MatSnackBar } from '@angular/material/snack-bar';
import { SnackBarComponent } from '../../common/snack-bar/snack-bar.component';

import { calculateErrors } from './../../../utils/get-error-validators';

import { Usuario } from './../../../interfaces/usuario/usuario';
import { safeLocalStorage } from '@utils/platform';


@Component({
  selector: 'app-change-password',
  templateUrl: './change-password.component.html',
  styleUrls: ['./change-password.component.scss']
})
export class ChangePasswordComponent implements OnInit {
  private formBuilder = inject(FormBuilder);
  private _snackBar = inject(MatSnackBar);
  private _router = inject(Router);
  private _usuariosService = inject(UsuariosService);


  public fields: object[] = [
    { field: 'id', alias: 'ID'},
    { field: 'correo', alias: 'Correo Electronico'},
    { field: 'clave', alias: 'Clave Actual'},
    { field: 'nclave', alias: 'Nueva Clave'},
    { field: 'cclave', alias: 'Confirme Nueva Clave'},
  ];
  public changePassForm!: FormGroup;
  public hide = true;
  public userInfo: Usuario;

  constructor() {
    const stored = safeLocalStorage.getItem('userInfo');
    this.userInfo = stored ? JSON.parse(stored) : {} as Usuario;
  }

  ngOnInit(): void {
    this.changePassForm = this.formBuilder.group({
      correo: [this.userInfo.correo, Validators.required],
      // Datos Personales
      clave: ['',  [
        Validators.required,
        Validators.minLength(8),
        Validators.maxLength(20),
        Validators.pattern("^[a-zA-Z0-9!$%&*+]+$")
      ]],
      nclave: ['', [
        Validators.required,
        Validators.minLength(8),
        Validators.maxLength(20),
        Validators.pattern("^[a-zA-Z0-9!$%&*+]+$")
      ]],
      cclave: ['', [
        Validators.required,
        Validators.minLength(8),
        Validators.maxLength(20),
        Validators.pattern("^[a-zA-Z0-9!$%&*+]+$")
      ]
      ]
    });
  }

  cambiarClave() {
    if (this.changePassForm.valid) {
      if (this.changePassForm.get('nclave')!.value !== this.changePassForm.get('cclave')!.value) {
        this.openSnackBar(['Las Clave Nueva y Su Confirmacion no Son iguales'], 'snack-bar-error');
      } else {
        const payload = {
          actual: this.changePassForm.get('clave')!.value,
          clave: this.changePassForm.get('nclave')!.value,
          rclave: this.changePassForm.get('cclave')!.value
        };
        this._usuariosService.changePass(payload)
        .subscribe(
          data => {
            if (data.success) {
              this.openSnackBar(data.message, 'snack-bar-done');
              this.changePassForm.reset();
              this.changePassForm.get('correo')!.setValue(this.userInfo.correo);
            } else {
              this.openSnackBar(data.message, 'snack-bar-error');
            }
          },
          error => {
            const msg = error.error?.message || 'Error al cambiar la clave';
            this.openSnackBar([msg], 'snack-bar-error');
          }
        );
      }
    } else {
      const errors = calculateErrors(this.changePassForm, this.fields);
      const message = errors.map(error => error.message);
      this.openSnackBar(message, 'snack-bar-error');
    }
    console.log(this.changePassForm.value);
  }


  openSnackBar(message: string[] | undefined, classcss: string) {
    this._snackBar.openFromComponent(SnackBarComponent, {
      duration: 5000,
      data: message,
      panelClass: [classcss],
    });
  }

  getErrorMessage() {
    if (this.changePassForm.controls.email.hasError('required')) {
      return 'You must enter a value';
    }

    return this.changePassForm.controls.email.hasError('email') ? 'Not a valid email' : '';
  }
}
