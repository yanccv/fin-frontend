// Modules
import {CommonModule} from '@angular/common';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';

import {MatAutocompleteModule} from '@angular/material/autocomplete';
import {MatCheckboxModule} from '@angular/material/checkbox';
import {MatDialogModule} from '@angular/material/dialog';


import {MatFormFieldModule} from '@angular/material/form-field';
import {MatExpansionModule} from '@angular/material/expansion';
import {MatTimepickerModule} from 'mat-timepicker';
import {MatIconModule} from "@angular/material/icon";
import {MatInputModule} from "@angular/material/input";
import {MatOptionModule} from '@angular/material/core';
import {MatPaginatorModule} from '@angular/material/paginator';
import {MatSnackBarModule} from '@angular/material/snack-bar';
import {MatTableModule} from '@angular/material/table';
import {MatSortModule} from '@angular/material/sort';
// import {MatBadgeModule} from '@angular/material/badge';
// import {NgxPayPalModule} from 'ngx-paypal';
import {MatTooltipModule} from '@angular/material/tooltip';
import { MatTreeModule } from "@angular/material/tree";

import {MatSelectModule} from '@angular/material/select';

import {NgModule} from '@angular/core';
import {RouterModule, Routes} from '@angular/router';
import { MatListModule } from '@angular/material/list';
// Componentes
import { DashboardComponent } from './dashboard.component';
import { MatSidenavModule } from '@angular/material/sidenav';
import { ShareDashboardModule } from '@componentes/common/share-dashboard/share-dashboard.module';
import { GeneralGuard } from '@utils/general.guard';
import { HomeComponent } from '@componentes/dashboard/home/home.component';

import { DialogDeleteComponent } from '@componentes/common/dialog-delete/dialog-delete.component';
import { NgxPayPalModule } from 'ngx-paypal';


const routes: Routes = [{
        path: '',
        component: DashboardComponent,
        children: [
            {
                path: 'home',
                component: HomeComponent,
                canActivate: [GeneralGuard]
            }, {
                path: 'usuarios',
                loadChildren: () => import('./usuarios/usuarios.module').then(m => m.UsuariosModule)
            }, {
                path: 'cursos',
                loadChildren: () => import('./cursos/cursos.module').then(m => m.CursosModule)
            }, {
                path: 'asesorias',
                loadChildren: () => import('./asesorias/asesorias.module').then(m => m.AsesoriasModule)
            }, {
                path: 'publicidad',
                loadChildren: () => import('./publicidad/publicidad.module').then(m => m.PublicidadModule)
            }, {
                path: 'contenido',
                loadChildren: () => import('./contenido/contenido.module').then(m => m.ContenidoModule)
            }, {
                path: 'taxonomia',
                loadChildren: () => import('./taxonomia/taxonomia.module').then(m => m.TaxonomiaModule)
            }, {
                path: 'configuracion',
                loadChildren: () => import('./configuracion/configuracion.module').then(m => m.ConfiguracionModule)
            }, {
                  path: '',
                  pathMatch: 'full',
                  redirectTo: '/dashboard/home'
              }
        ]
    }];

@NgModule({
    imports: [
        FormsModule,
        CommonModule,
        MatSidenavModule,
        ShareDashboardModule,
        ReactiveFormsModule,
        MatCheckboxModule,
        MatExpansionModule,
        MatDialogModule,
        MatIconModule,
        MatInputModule,
        MatFormFieldModule,
        MatSnackBarModule,
        // MatSidenavModule,
        MatTimepickerModule,
        MatOptionModule,
        MatAutocompleteModule,
        MatTableModule,
        MatSortModule,
        MatPaginatorModule,
        NgxPayPalModule,
        // MatBadgeModule,
        MatTooltipModule,
        MatSelectModule,
        MatTreeModule,
        MatListModule,
        RouterModule.forChild(routes)
    ],
    exports: [
        RouterModule,
        NgxPayPalModule,
    ],
    declarations: [
        DashboardComponent,
        HomeComponent,
        DialogDeleteComponent
    ]

})
export class DashboardRoutingModule {}
