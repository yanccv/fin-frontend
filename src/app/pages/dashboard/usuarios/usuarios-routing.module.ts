import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { GeneralGuard } from '@utils/general.guard';
import { PerfilComponent } from '@componentes/dashboard/perfil/perfil.component';
import { PerfilProfesionalComponent } from '@componentes/dashboard/perfil-profesional/perfil-profesional.component';

import { MisRsocialesComponent } from '@componentes/dashboard/mis-rsociales/mis-rsociales.component';
import { ChangePasswordComponent } from '@componentes/dashboard/change-password/change-password.component';
import { UsuariosListComponent } from '@componentes/dashboard/usuarios-list/usuarios-list.component';
import { AgendaComponent } from '@componentes/dashboard/agenda/agenda.component';
import { PaymentPendingComponent } from '@componentes/dashboard/payment-pending/payment-pending.component';

const routes: Routes = [
  {
    path: 'perfil',
    component: PerfilComponent,
    canActivate: [GeneralGuard]
  },
  {
    path: 'perfil-profesional',
    component: PerfilProfesionalComponent,
    canActivate: [GeneralGuard]
  },

  {
    path: 'rsociales',
    component: MisRsocialesComponent,
    canActivate: [GeneralGuard],
    data: { permiso: { link: 'mis-rsociales', action: 'visibility' } }
  },
  {
    path: 'change-password',
    component: ChangePasswordComponent,
    canActivate: [GeneralGuard]
  },
  {
    path: 'usuarios-list',
    component: UsuariosListComponent,
    canActivate: [GeneralGuard],
    data: { permiso: { link: 'usuarios/usuarios-list', action: 'visibility' } }
  },
  // {
  //   path: 'formacion',
  //   component: FormacionComponent,
  //   canActivate: [GeneralGuard]
  // },
  // {
  //   path: 'experiencia',
  //   component: ExperienciaComponent,
  //   canActivate: [GeneralGuard]
  // },
  {
    path: 'agenda',
    component: AgendaComponent,
    canActivate: [GeneralGuard]
  },
  {
    path: 'payment-pending',
    component: PaymentPendingComponent,
    canActivate: [GeneralGuard]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class UsuariosRoutingModule { }
