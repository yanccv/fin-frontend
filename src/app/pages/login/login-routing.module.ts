import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
// import { SignInModule } from '@modulos/sign-in.module';
import { LoginComponent } from './login.component';

const routes: Routes = [
  {
    path: '',
    component: LoginComponent
  }
];

@NgModule({
  imports: [
    // SignInModule,
    RouterModule.forChild(routes)
  ],
  exports: [RouterModule]
})
export class LoginRoutingModule { }
