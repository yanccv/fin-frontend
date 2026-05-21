import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { GeneralGuard } from '@utils/general.guard';
import { PublicidadTipoListComponent } from '@componentes/dashboard/publicidad-tipo-list/publicidad-tipo-list.component';
import { PublicidadPrecioListComponent } from '@componentes/dashboard/publicidad-precio-list/publicidad-precio-list.component';
import { PublicidadSeccionesListComponent } from '@componentes/dashboard/publicidad-secciones-list/publicidad-secciones-list.component';
import { PublicidadListComponent } from '@componentes/dashboard/publicidad-list/publicidad-list.component';
import { PublicidadComponent } from '@componentes/dashboard/publicidad/publicidad.component';

const routes: Routes = [
  {
    path: 'publicity-type-list',
    component: PublicidadTipoListComponent,
    canActivate: [GeneralGuard]
  },
  {
    path: 'publicity-price-list',
    component: PublicidadPrecioListComponent,
    canActivate: [GeneralGuard]
  },
  {
    path: 'publicity-secciones-list',
    component: PublicidadSeccionesListComponent,
    canActivate: [GeneralGuard]
  },
  {
    path: 'publicity-list',
    component: PublicidadListComponent,
    canActivate: [GeneralGuard]
  },
  {
    path: 'publicity-add',
    component: PublicidadComponent,
    canActivate: [GeneralGuard]
  },
  {
    path: 'my-publicity',
    component: PublicidadListComponent,
    canActivate: [GeneralGuard]
  }

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PublicidadRoutingModule { }
