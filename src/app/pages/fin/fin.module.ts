import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CarouselModule } from 'ngx-owl-carousel-o';
import { FinRoutingModule } from './fin-routing.module';
import { ShareFooterModule } from '@modulos/share-footer.module';
import { SharedModule } from '../../modules/shared.module';

// Componentes
import { FinComponent } from './fin.component';
import { FinCarouselFwComponent } from '@componentes/fin/fin-carousel-fw/fin-carousel-fw.component';
import { FinNavbarComponent } from '@componentes/fin/fin-navbar/fin-navbar.component';
import { FinTeamComponent } from '@componentes/fin/fin-team/fin-team.component';
import { FinPensarComponent } from '@componentes/fin/fin-pensar/fin-pensar.component';
import { FinPensarCardComponent } from '@componentes/fin/fin-pensar-card/fin-pensar-card.component';
import { FinMsgComponent } from '@componentes/fin/fin-msg/fin-msg.component';
import { FinServiciosComponent } from '@componentes/fin/fin-servicios/fin-servicios.component';
import { FinSomosComponent } from '@componentes/fin/fin-somos/fin-somos.component';
import { FinSolucionesComponent } from '@componentes/fin/fin-soluciones/fin-soluciones.component';
import { FinFaqComponent } from '@componentes/fin/fin-faq/fin-faq.component';
import { FinSubscribeComponent } from '@componentes/fin/fin-subscribe/fin-subscribe.component';
import { FinContactComponent } from '@componentes/fin/fin-contact/fin-contact.component';
import { ReactiveFormsModule } from '@angular/forms';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { RecaptchaFormsModule, RecaptchaModule } from 'ng-recaptcha';
import { MatDialogModule } from '@angular/material/dialog';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { MatSelectModule } from '@angular/material/select';


@NgModule({
  declarations: [
    FinNavbarComponent,
    FinCarouselFwComponent,
    FinComponent,
    FinTeamComponent,
    FinSomosComponent,
    FinPensarComponent,
    FinPensarCardComponent,
    FinMsgComponent,
    FinServiciosComponent,
    FinSolucionesComponent,
    FinFaqComponent,
    FinSubscribeComponent,
    FinContactComponent,
  ],
  imports: [
    CommonModule,
    FinRoutingModule,
    CarouselModule,
    ShareFooterModule,
    SharedModule,
    ReactiveFormsModule,
    MatSnackBarModule,
    MatDialogModule,
    RecaptchaModule,
    RecaptchaFormsModule,
    MatAutocompleteModule,
    MatSelectModule
  ]
})
export class FinModule { }
