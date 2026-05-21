import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SignInComponent } from '@componentes/common/sign-in/sign-in.component';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { MatDialogModule } from '@angular/material/dialog';
import { ReactiveFormsModule } from '@angular/forms';
import { RecaptchaFormsModule, RecaptchaModule } from 'ng-recaptcha';
import { SharedModule } from './shared.module';

@NgModule({
  declarations: [SignInComponent],
  imports: [
    CommonModule,
    MatSnackBarModule,
    MatDialogModule,
    ReactiveFormsModule,
    RecaptchaModule,
    RecaptchaFormsModule,
    SharedModule
  ],
  exports: [SignInComponent]
})
export class SignInModule { }
