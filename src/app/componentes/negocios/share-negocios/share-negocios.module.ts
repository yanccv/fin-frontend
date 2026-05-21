import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavbarNegociosComponent } from './navbar-negocios/navbar-negocios.component';
import { FooterNegociosComponent } from './footer-negocios/footer-negocios.component';
import { RouterModule } from '@angular/router';



@NgModule({
  declarations: [
    NavbarNegociosComponent,
    FooterNegociosComponent
  ],
  imports: [
    CommonModule,
    RouterModule
  ],
  exports: [
    NavbarNegociosComponent,
    FooterNegociosComponent
  ]
})
export class ShareNegociosModule { }
