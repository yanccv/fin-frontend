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

import { TaxonomiaRoutingModule } from './taxonomia-routing.module';
import { SharedModule } from '@modulos/shared.module';

import { CategoriasListComponent } from '@componentes/dashboard/categorias-list/categorias-list.component';
import { CategoriasComponent } from '@componentes/dashboard/categorias/categorias.component';
import { SubcategoriasListComponent } from '@componentes/dashboard/subcategorias-list/subcategorias-list.component';
import { SubcategoriasComponent } from '@componentes/dashboard/subcategorias/subcategorias.component';
import { ServiciosListComponent } from '@componentes/dashboard/servicios-list/servicios-list.component';
import { ServiciosComponent } from '@componentes/dashboard/servicios/servicios.component';

@NgModule({
  declarations: [
    CategoriasListComponent,
    CategoriasComponent,
    SubcategoriasListComponent,
    SubcategoriasComponent,
    ServiciosListComponent,
    ServiciosComponent
  ],
  imports: [
    CommonModule,
    SharedModule,
    TaxonomiaRoutingModule,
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
    MatListModule
  ]
})
export class TaxonomiaModule { }
