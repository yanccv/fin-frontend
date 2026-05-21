import { Component, OnInit } from '@angular/core';
import { EmailValidator, FormArray, UntypedFormBuilder, FormControl, UntypedFormGroup, Validators} from '@angular/forms';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import { map, startWith} from 'rxjs/operators';

import { UsuariosService } from '@servicios/usuarios.service';

import { MatSnackBar } from '@angular/material/snack-bar';
import { SnackBarComponent } from '../../common/snack-bar/snack-bar.component';

import { CustonValidator } from './../../../utils/custon-validators';
import { calculateErrors } from './../../../utils/get-error-validators';

import { Usuario } from './../../../interfaces/usuario/usuario';


@Component({
  selector: 'app-change-password',
  templateUrl: './change-password.component.html',
  styleUrls: ['./change-password.component.scss']
})
export class ChangePasswordComponent implements OnInit {

  public fields: Array<Object> = [
    { field: 'id', alias: 'ID'},
    { field: 'correo', alias: 'Correo Electronico'},
    { field: 'clave', alias: 'Clave Actual'},
    { field: 'nclave', alias: 'Nueva Clave'},
    { field: 'cclave', alias: 'Confirme Nueva Clave'},
  ];
  public changePassForm!: UntypedFormGroup;
  public hide = true;
  public userInfo: Usuario;

  constructor(
    private formBuilder: UntypedFormBuilder,
    //private reCaptchaV3Service: ReCaptchaV3Service,
    private _snackBar: MatSnackBar,
    private _router: Router,
    private _usuariosService: UsuariosService
  ) {
    this.userInfo = JSON.parse(localStorage.getItem('userInfo')!);
  }

  ngOnInit(): void {
    this.changePassForm = this.formBuilder.group({
      correo: [this.userInfo.correo, Validators.required],
      // Datos Personales
      clave: ['',  [
        Validators.required,
        Validators.minLength(8),
        Validators.maxLength(20),
        Validators.pattern("^[a-zA-Z0-9\!\$\%\&\*\+]+$")
      ]],
      nclave: ['', [
        Validators.required,
        Validators.minLength(8),
        Validators.maxLength(20),
        Validators.pattern("^[a-zA-Z0-9\!\$\%\&\*\+]+$")
      ]],
      cclave: ['', [
        Validators.required,
        Validators.minLength(8),
        Validators.maxLength(20),
        Validators.pattern("^[a-zA-Z0-9\!\$\%\&\*\+]+$")
      ]
      ]
    });
  }

  cambiarClave() {
    if (this.changePassForm.valid) {
      if (this,this.changePassForm.get('nclave')!.value !== this.changePassForm.get('cclave')!.value) {
        this.openSnackBar(['Las Clave Nueva y Su Confirmacion no Son iguales'], 'snack-bar-error');
      } else {
        this._usuariosService.changePass(this.changePassForm.value)
        .subscribe(
          data => {
            if (data.success) {
              this.openSnackBar(data.message, 'snack-bar-success');
              this.changePassForm.reset();
              this,this.changePassForm.get('correo')!.setValue(this.userInfo.correo);
            } else {
              this.openSnackBar(data.message, 'snack-bar-error');
            }
          },
          error => {
            console.log(error);
          }
        );
      }
    } else {
      let errors = calculateErrors(this.changePassForm, this.fields);
      let message:Array<Object> = errors.map(error => error.message);
      this.openSnackBar(message, 'snack-bar-error');
    }
    console.log(this.changePassForm.value);
  }


  openSnackBar(message: Array<Object>, classcss: string) {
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
