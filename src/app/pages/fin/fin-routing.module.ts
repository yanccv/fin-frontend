import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { FinComponent } from './fin.component';

const routes: Routes = [
  {
    path: '', component: FinComponent,
  }
];

@NgModule({
  imports: [
    RouterModule.forChild(routes),
  ],
  exports: [RouterModule]
})
export class FinRoutingModule { }

