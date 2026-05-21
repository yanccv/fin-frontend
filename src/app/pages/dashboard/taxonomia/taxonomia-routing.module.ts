import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { GeneralGuard } from '@utils/general.guard';
import { CategoriasListComponent } from '@componentes/dashboard/categorias-list/categorias-list.component';
import { SubcategoriasListComponent } from '@componentes/dashboard/subcategorias-list/subcategorias-list.component';
import { ServiciosListComponent } from '@componentes/dashboard/servicios-list/servicios-list.component';

const routes: Routes = [
  {
    path: 'categorias-list',
    component: CategoriasListComponent,
    canActivate: [GeneralGuard]
  },
  {
    path: 'subcategorias-list/:idcategoria',
    component: SubcategoriasListComponent,
    canActivate: [GeneralGuard]
  },
  {
    path: 'services-list',
    component: ServiciosListComponent,
    canActivate: [GeneralGuard]
  }

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class TaxonomiaRoutingModule { }
