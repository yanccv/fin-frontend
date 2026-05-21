import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from '../../componentes/negocios/home/home.component';
import { ShareNegociosModule } from '@componentes/negocios/share-negocios/share-negocios.module';
import { NegociosComponent } from './negocios.component';
import { SlideNegociosComponent } from '@componentes/negocios/slide-negocios/slide-negocios.component';
import { CommonModule } from '@angular/common';
import { AvisosPreviewComponent } from '../../componentes/negocios/avisos-preview/avisos-preview.component';
import { ClasificadosSlideComponent } from '../../componentes/negocios/clasificados-slide/clasificados-slide.component';
import { ClasificadosSearchPreviewComponent } from '../../componentes/negocios/clasificados-search-preview/clasificados-search-preview.component';

const routes: Routes = [{
  path: '',
  component: NegociosComponent,
  children: [
      {
          path: 'home',
          component: HomeComponent,
      }, {
        path: '',
        pathMatch: 'full',
        redirectTo: '/negocios/home'
    }

  ]
}];

@NgModule({
  imports: [
    CommonModule,
    ShareNegociosModule,
    RouterModule.forChild(routes)
  ],
  exports: [RouterModule, ShareNegociosModule],
  declarations: [
    HomeComponent,
    SlideNegociosComponent,
    AvisosPreviewComponent,
    ClasificadosSlideComponent,
    ClasificadosSearchPreviewComponent
  ]
})
export class NegociosRoutingModule { }
