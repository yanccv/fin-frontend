import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FinFooterComponent } from '@componentes/fin/fin-footer/fin-footer.component';



@NgModule({
  declarations: [FinFooterComponent],
  imports: [
    CommonModule,

  ],
  exports: [
    FinFooterComponent
  ]
})
export class ShareFooterModule { }
