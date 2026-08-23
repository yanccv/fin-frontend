import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { GeneralGuard } from '@utils/general.guard';
import { AasesoriaListComponent } from '@componentes/dashboard/aasesoria-list/aasesoria-list.component';

const routes: Routes = [
  {
    path: 'aasesoria',
    component: AasesoriaListComponent,
    canActivate: [GeneralGuard],
    data: { permiso: { link: 'aasesoria/aasesoria-list', action: 'visibility' } }
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AsesoriasRoutingModule { }
