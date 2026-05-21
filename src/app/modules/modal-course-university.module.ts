import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatDialogModule } from '@angular/material/dialog';
import { MatExpansionModule} from '@angular/material/expansion';
import { UniversityCourseRegisterComponent } from '@componentes/university/university-course-register/university-course-register.component';
import { UniversityCourseInfoComponent } from '@componentes/university/university-course-info/university-course-info.component';
import { ReactiveFormsModule } from '@angular/forms';
import { MatTabsModule} from '@angular/material/tabs';
import { MatAutocompleteModule} from '@angular/material/autocomplete';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { RecaptchaFormsModule, RecaptchaModule } from 'ng-recaptcha';
import { SignInModule } from './sign-in.module';
import { SharedModule } from './shared.module';

@NgModule({
  declarations: [
    UniversityCourseInfoComponent,
    UniversityCourseRegisterComponent,
  ],
  imports: [
    CommonModule,
    MatDialogModule,
    MatExpansionModule,
    ReactiveFormsModule,
    MatTabsModule,
    MatAutocompleteModule,
    MatSnackBarModule,
    RecaptchaFormsModule,
    RecaptchaModule,
    SignInModule,
    SharedModule
  ],
  exports: [
    UniversityCourseInfoComponent,
    UniversityCourseRegisterComponent
  ]
})
export class ModalCourseUniversityModule { }
