import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SnackBarComponent } from '../componentes/common/snack-bar/snack-bar.component';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { PermisoDirective } from '../directives/permiso.directive';

@NgModule({
  declarations: [
    SnackBarComponent,
    PermisoDirective
  ],
  imports: [
    CommonModule,
    MatSnackBarModule
  ],
  exports: [
    SnackBarComponent,
    PermisoDirective
  ]
})
export class SharedModule { }
