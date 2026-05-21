import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { NegociosRoutingModule } from './negocios-routing.module';
import { NegociosComponent } from './negocios.component';
import { ShareNegociosModule } from '@componentes/negocios/share-negocios/share-negocios.module';


@NgModule({
  declarations: [
    NegociosComponent,
  ],
  imports: [
    CommonModule,
    NegociosRoutingModule,
    ShareNegociosModule
  ]
})
export class NegociosModule { }
