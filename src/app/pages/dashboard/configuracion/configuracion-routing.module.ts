import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { GeneralGuard } from '@utils/general.guard';
import { MenuListComponent } from '@componentes/dashboard/menu-list/menu-list.component';
import { ProfesionesListComponent } from '@componentes/dashboard/profesiones-list/profesiones-list.component';
import { EntesComponent } from '@componentes/dashboard/entes/entes.component';
import { ImpuestosComponent } from '@componentes/dashboard/impuestos/impuestos.component';
import { PerfilesListComponent } from '@componentes/dashboard/perfiles-list/perfiles-list.component';

const routes: Routes = [
  {
    path: 'menu',
    component: MenuListComponent,
    canActivate: [GeneralGuard]
  },
  {
    path: 'profesiones-list',
    component: ProfesionesListComponent,
    canActivate: [GeneralGuard]
  },
  {
    path: 'entes',
    component: EntesComponent,
    canActivate: [GeneralGuard]
  },
  {
    path: 'impuestos',
    component: ImpuestosComponent,
    canActivate: [GeneralGuard]
  },
  {
    path: 'perfiles',
    component: PerfilesListComponent,
    canActivate: [GeneralGuard]
    },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ConfiguracionRoutingModule { }
