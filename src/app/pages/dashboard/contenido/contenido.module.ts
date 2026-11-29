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

import { ContenidoRoutingModule } from './contenido-routing.module';
import { SharedModule } from '@modulos/shared.module';

import { PagesListComponent } from '@componentes/dashboard/pages-list/pages-list.component';
import { PagesComponent } from '@componentes/dashboard/pages/pages.component';
import { RssListComponent } from '@componentes/dashboard/rss-list/rss-list.component';
import { RssEditComponent } from '@componentes/dashboard/rss-edit/rss-edit.component';

@NgModule({
  declarations: [
    PagesListComponent,
    PagesComponent,
    RssListComponent,
    RssEditComponent
  ],
  imports: [
    CommonModule,
    SharedModule,
    ContenidoRoutingModule,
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
export class ContenidoModule { }
