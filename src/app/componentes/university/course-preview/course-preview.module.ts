import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CoursePreviewComponent } from './course-preview.component';
import { SearchComponent } from './search/search.component';
import { CoursePreviewCardsModule } from './cards/cards.module';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';




@NgModule({
  declarations: [
    CoursePreviewComponent,
    SearchComponent
  ],
  imports: [
    CommonModule,
    CoursePreviewCardsModule,
    MatFormFieldModule,
    MatIconModule,
    MatInputModule
  ],
  exports: [
    CoursePreviewComponent
  ]
})
export class CoursePreviewModule { }
