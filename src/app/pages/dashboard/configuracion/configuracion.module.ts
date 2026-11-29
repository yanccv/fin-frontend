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
import { MatTreeModule } from '@angular/material/tree';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatTimepickerModule } from 'mat-timepicker';
import { NgxPayPalModule } from 'ngx-paypal';

import { ConfiguracionRoutingModule } from './configuracion-routing.module';
import { SharedModule } from '@modulos/shared.module';

import { MenuListComponent } from '@componentes/dashboard/menu-list/menu-list.component';
import { MenuEditComponent } from '@componentes/dashboard/menu-edit/menu-edit.component';
import { MenuPermisosEditComponent } from '@componentes/dashboard/menu-permisos-edit/menu-permisos-edit.component';
import { TreeMenuComponent } from '@componentes/dashboard/tree-menu/tree-menu.component';
import { PerfilesListComponent } from '@componentes/dashboard/perfiles-list/perfiles-list.component';
import { PerfilesEditComponent } from '@componentes/dashboard/perfiles-edit/perfiles-edit.component';
import { ViewMenusComponent } from '@componentes/dashboard/view-menus/view-menus.component';
import { ProfesionesListComponent } from '@componentes/dashboard/profesiones-list/profesiones-list.component';
import { ProfesionesEditComponent } from '@componentes/dashboard/profesiones-edit/profesiones-edit.component';
import { EntesComponent } from '@componentes/dashboard/entes/entes.component';
import { ImpuestosComponent } from '@componentes/dashboard/impuestos/impuestos.component';
import { ShowPermissionsPipe } from 'src/app/pipe/show-permissions.pipe';
import { ShowMenuInSelectPipe } from 'src/app/pipe/show-menu-in-select.pipe';

@NgModule({
  declarations: [
    MenuListComponent,
    MenuEditComponent,
    MenuPermisosEditComponent,
    TreeMenuComponent,
    ViewMenusComponent,
    ProfesionesListComponent,
    ProfesionesEditComponent,
    EntesComponent,
    ImpuestosComponent,
    ShowPermissionsPipe,
    ShowMenuInSelectPipe,
    PerfilesListComponent,
    PerfilesEditComponent
  ],
  imports: [
    CommonModule,
    SharedModule,
    ConfiguracionRoutingModule,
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
    MatTreeModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatTimepickerModule,
    NgxPayPalModule
  ]
})
export class ConfiguracionModule { }
