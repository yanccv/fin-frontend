import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { GeneralGuard } from '@utils/general.guard';
import { CoursesListComponent } from '@componentes/dashboard/courses-list/courses-list.component';

const routes: Routes = [
  {
    path: 'courses-list',
    component: CoursesListComponent,
    canActivate: [GeneralGuard],
    data: { permiso: { link: 'courses/courses-list', action: 'visibility' } }
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CursosRoutingModule { }
