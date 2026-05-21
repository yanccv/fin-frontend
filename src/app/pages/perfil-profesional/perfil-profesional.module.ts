import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PerfilProfesionalComponent } from './perfil-profesional.component';
import { RouterModule } from '@angular/router';
import { NavbarComponent } from './navbar/navbar.component';
import { InformacionPersonalComponent } from './informacion-personal/informacion-personal.component';
import { MatIconModule } from '@angular/material/icon';
import { ExperienciaLaboralComponent } from './experiencia-laboral/experiencia-laboral.component';
import { FormacionAcademicaComponent } from './formacion-academica/formacion-academica.component';
import { AgendarComponent } from './agendar/agendar.component';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { ReactiveFormsModule } from '@angular/forms';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { MatSelectModule } from '@angular/material/select';
import { MatDialogModule } from '@angular/material/dialog';
import { CarouselModule } from 'ngx-owl-carousel-o';
import { ShareFooterModule } from '@modulos/share-footer.module';
import { SharedModule } from '../../modules/shared.module';

@NgModule({
    declarations: [
        PerfilProfesionalComponent,
        NavbarComponent,
        InformacionPersonalComponent,
        ExperienciaLaboralComponent,
        FormacionAcademicaComponent,
        AgendarComponent,
    ],
    // schemas: [CUSTOM_ELEMENTS_SCHEMA],
    imports: [
        CommonModule,
        MatIconModule,
        MatSnackBarModule,
        ReactiveFormsModule,
        MatAutocompleteModule,
        MatSelectModule,
        MatDialogModule,
        CarouselModule,
        ShareFooterModule,
        SharedModule,
        RouterModule.forChild([
          {
              path: '',
              component: PerfilProfesionalComponent,
          },
        ]),
    ],
    exports: [],
})
export class PerfilProfesionalModule {}
