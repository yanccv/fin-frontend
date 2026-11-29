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
import { MatOptionModule } from '@angular/material/core';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { MatTableModule } from '@angular/material/table';
import { MatSortModule } from '@angular/material/sort';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatSelectModule } from '@angular/material/select';
import { MatListModule } from '@angular/material/list';

import { PublicidadRoutingModule } from './publicidad-routing.module';
import { SharedModule } from '@modulos/shared.module';

import { PublicidadTipoListComponent } from '@componentes/dashboard/publicidad-tipo-list/publicidad-tipo-list.component';
import { PublicidadTipoComponent } from '@componentes/dashboard/publicidad-tipo/publicidad-tipo.component';
import { PublicidadPrecioComponent } from '@componentes/dashboard/publicidad-precio/publicidad-precio.component';
import { PublicidadPrecioListComponent } from '@componentes/dashboard/publicidad-precio-list/publicidad-precio-list.component';
import { PublicidadSeccionesListComponent } from '@componentes/dashboard/publicidad-secciones-list/publicidad-secciones-list.component';
import { PublicidadSeccionesComponent } from '@componentes/dashboard/publicidad-secciones/publicidad-secciones.component';
import { PublicidadListComponent } from '@componentes/dashboard/publicidad-list/publicidad-list.component';
import { PublicidadComponent } from '@componentes/dashboard/publicidad/publicidad.component';
import { NgxPayPalModule } from 'ngx-paypal';

@NgModule({
  declarations: [
    PublicidadTipoListComponent,
    PublicidadTipoComponent,
    PublicidadPrecioComponent,
    PublicidadPrecioListComponent,
    PublicidadSeccionesListComponent,
    PublicidadSeccionesComponent,
    PublicidadListComponent,
    PublicidadComponent
  ],
  imports: [
    CommonModule,
    SharedModule,
    PublicidadRoutingModule,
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
    NgxPayPalModule
  ]
})
export class PublicidadModule { }
