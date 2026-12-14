import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { GeneralGuard } from '@utils/general.guard';
import { AasesoriaListComponent } from '@componentes/dashboard/aasesoria-list/aasesoria-list.component';

const routes: Routes = [
  {
    path: 'aasesoria-list',
    component: AasesoriaListComponent,
    canActivate: [GeneralGuard],
    data: { permiso: { link: 'asesorias/aasesoria', action: 'visibility' } }
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AsesoriasRoutingModule { }
