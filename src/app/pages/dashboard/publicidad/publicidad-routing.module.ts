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
    canActivate: [GeneralGuard],
    data: { permiso: { link: 'publicidad/publicidad-tipo-list', action: 'visibility' } }
  },
  {
    path: 'publicity-price-list',
    component: PublicidadPrecioListComponent,
    canActivate: [GeneralGuard],
    data: { permiso: { link: 'publicidad/publicidad-precio-list', action: 'visibility' } }
  },
  {
    path: 'publicity-secciones-list',
    component: PublicidadSeccionesListComponent,
    canActivate: [GeneralGuard],
    data: { permiso: { link: 'publicidad/publicidad-secciones', action: 'visibility' } }
  },
  {
    path: 'publicity-list',
    component: PublicidadListComponent,
    canActivate: [GeneralGuard],
    data: { permiso: { link: 'publicidad/publicidad-list', action: 'visibility' } }
  },
  {
    path: 'publicity-add',
    component: PublicidadComponent,
    canActivate: [GeneralGuard],
    data: { permiso: { link: 'publicidad/publicidad-add', action: 'visibility' } }
  },
  {
    path: 'my-publicity',
    component: PublicidadListComponent,
    canActivate: [GeneralGuard],
    data: { permiso: { link: 'publicidad/publicidad-list', action: 'visibility' } }
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PublicidadRoutingModule { }
