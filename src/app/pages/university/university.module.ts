import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { UniversityRoutingModule } from './university-routing.module';
import { UniversityComponent } from './university.component';
import { CarouselFwUniversidadComponent } from '@componentes/university/carousel-fw-universidad/carousel-fw-universidad.component';
import { NavbarUniversidadComponent } from '@componentes/university/navbar-universidad/navbar-universidad.component';
import { UniversityCarouselFwComponent } from '@componentes/university/university-carousel-fw/university-carousel-fw.component';
import { UniversityNavbarComponent } from '@componentes/university/university-navbar/university-navbar.component';
import { UniversitySomosComponent } from '@componentes/university/university-somos/university-somos.component';
import { UniversityUniversitiesComponent } from '../../componentes/university/university-universities/university-universities.component';
import { UniversityFaqComponent } from '../../componentes/university/university-faq/university-faq.component';
import { ShareFooterModule } from 'src/app/modules/share-footer.module';
import { UniversityCoursePreviewCardsComponent } from '@componentes/university/university-course-preview/university-course-preview.component';
import { UniversityCoursesComponent } from '@componentes/university/university-courses/university-courses.component';
import { ShowPricePipe } from 'src/app/pipe/show-price.pipe';
// import { UniversityCourseInfoComponent } from '../../componentes/university/university-course-info/university-course-info.component';
// import { UniversityCourseRegisterComponent } from '../../componentes/university/university-course-register/university-course-register.component';
import { ModalCourseUniversityModule } from 'src/app/modules/modal-course-university.module';

// import { UniversityCoursesComponent } from '../../componentes/university/university-courses/university-courses.component';
// import { ShareFooterModule } from 'src/app/modules/share-footer.module';


@NgModule({
  declarations: [
    UniversityComponent,
    CarouselFwUniversidadComponent,
    NavbarUniversidadComponent,
    UniversityCarouselFwComponent,
    UniversityNavbarComponent,
    UniversitySomosComponent,
    UniversityUniversitiesComponent,
    UniversityFaqComponent,
    ShowPricePipe,
    UniversityCoursesComponent,
    UniversityCoursePreviewCardsComponent,
    // UniversityCourseInfoComponent,
    // UniversityCourseRegisterComponent,
  ],
  providers: [ShowPricePipe],
  imports: [
    CommonModule,
    UniversityRoutingModule,
    ShareFooterModule,
    ModalCourseUniversityModule
  ]
})
export class UniversityModule { }
