import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatIconModule } from "@angular/material/icon";
import { MatInputModule } from "@angular/material/input";
import { MatNativeDateModule } from '@angular/material/core';
import { MatOptionModule } from '@angular/material/core';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { MatTableModule } from '@angular/material/table';
import { MatSortModule } from '@angular/material/sort';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatSelectModule } from '@angular/material/select';
import { MatListModule } from '@angular/material/list';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatTimepickerModule } from 'mat-timepicker';
import { NgxPayPalModule } from 'ngx-paypal';

import { UsuariosRoutingModule } from './usuarios-routing.module';
import { SharedModule } from '@modulos/shared.module';

import { PerfilProfesionalComponent } from '@componentes/dashboard/perfil-profesional/perfil-profesional.component';
import { PerfilComponent } from '@componentes/dashboard/perfil/perfil.component';
import { MisRsocialesComponent } from '@componentes/dashboard/mis-rsociales/mis-rsociales.component';
import { ChangePasswordComponent } from '@componentes/dashboard/change-password/change-password.component';
import { UsuariosListComponent } from '@componentes/dashboard/usuarios-list/usuarios-list.component';
import { FormacionComponent } from '@componentes/dashboard/formacion/formacion.component';
import { ExperienciaComponent } from '@componentes/dashboard/experiencia/experiencia.component';

import { AgendaComponent } from '@componentes/dashboard/agenda/agenda.component';
import { PaymentPendingComponent } from '@componentes/dashboard/payment-pending/payment-pending.component';

@NgModule({
  declarations: [
    PerfilComponent,
    PerfilProfesionalComponent,
    MisRsocialesComponent,
    ChangePasswordComponent,
    UsuariosListComponent,
    FormacionComponent,
    ExperienciaComponent,
    AgendaComponent,
    PaymentPendingComponent
  ],
  imports: [
    CommonModule,
    SharedModule,
    UsuariosRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    MatCheckboxModule,
    MatExpansionModule,
    MatDialogModule,
    MatIconModule,
    MatInputModule,
    MatFormFieldModule,
    MatSnackBarModule,
    MatOptionModule,
    MatAutocompleteModule,
    MatTableModule,
    MatSortModule,
    MatPaginatorModule,
    MatTooltipModule,
    MatSelectModule,
    MatListModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatTimepickerModule,
    NgxPayPalModule
  ]
})
export class UsuariosModule { }
