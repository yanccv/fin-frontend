import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
// import { FinLoginComponent } from '@componentes/fin/fin-login/fin-login.component';

const routes: Routes = [
  // { path: '', redirectTo: 'fin', pathMatch: 'full' },
  { path: '',  loadChildren: () => import(`./pages/fin/fin.module`).then(m => m.FinModule) },
  { path: 'university', loadChildren: () => import('./pages/university/university.module').then(m => m.UniversityModule) },
  { path: 'negocios', loadChildren: () => import('./pages/negocios/negocios.module').then(m => m.NegociosModule) },
  {
    path: 'dashboard',
    loadChildren: () => import('./pages/dashboard/dashboard-routing.module').then((m) => m.DashboardRoutingModule)
},
{ path: 'login', loadChildren: () => import('./pages/login/login.module').then((m) => m.LoginModule) },
{ path: 'perfil-profesional/:id', loadChildren: () => import('./pages/perfil-profesional/perfil-profesional.module').then((m) => m.PerfilProfesionalModule) },
  // { path: 'leaves', loadChildren: () => import(`./leaves/leaves.module`).then(m => m.LeavesModule) },
  // { path: 'second-component', component: SecondComponent },
];

@NgModule({
  imports: [
    RouterModule.forRoot(
      routes
    )
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }
