import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CoursePreviewCardsComponent } from './cards.component';
import { MatCardModule } from '@angular/material/card';
import { MatBadgeModule } from '@angular/material/badge';
import { ShowPricePipe } from '../../../../pipe/show-price.pipe';



@NgModule({
  declarations: [
    CoursePreviewCardsComponent,
    ShowPricePipe
  ],
  imports: [
    CommonModule,
    MatCardModule,
    MatBadgeModule,
  ],
  exports: [
    CoursePreviewCardsComponent
  ]
})
export class CoursePreviewCardsModule { }
