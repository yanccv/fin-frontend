import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { GeneralGuard } from '@utils/general.guard';
import { PagesListComponent } from '@componentes/dashboard/pages-list/pages-list.component';
import { RssListComponent } from '@componentes/dashboard/rss-list/rss-list.component';

const routes: Routes = [
  {
    path: 'pages-list',
    component: PagesListComponent,
    canActivate: [GeneralGuard],
    data: { permiso: { link: 'pages/pages-list', action: 'visibility' } }
  },
  {
    path: 'rss-list',
    component: RssListComponent,
    canActivate: [GeneralGuard],
    data: { permiso: { link: 'rss/rss-list', action: 'visibility' } }
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ContenidoRoutingModule { }
