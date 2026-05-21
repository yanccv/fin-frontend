import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MAT_DRAWER_DEFAULT_AUTOSIZE, MatSidenavModule } from "@angular/material/sidenav";
// import { MatFormFieldModule } from '@angular/material/form-field';
// import { MatIconModule } from "@angular/material/icon";

import { DashboardRoutingModule } from './dashboard-routing.module';
import { MatDialogModule } from '@angular/material/dialog';
@NgModule({
  imports: [
    CommonModule,
    DashboardRoutingModule,
    MatSidenavModule,
    MatDialogModule,
  ],
  providers: [
    { provide: MAT_DRAWER_DEFAULT_AUTOSIZE, useValue: { autosize: true } }
  ],
  declarations: [],

})
export class DashboardModule { }
