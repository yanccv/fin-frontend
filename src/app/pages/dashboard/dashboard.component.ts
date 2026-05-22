import { Component, OnInit, inject } from '@angular/core';
import { AuthService } from "@servicios/auth.service";
import { Router } from '@angular/router';
@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  private _authService = inject(AuthService);
  private _router = inject(Router);


  public sideBarOpen = false;
  constructor() {
    if (this._authService.loggedInUserValue === null) {
      this._router.navigate(['login']);
    }
  }

  ngOnInit(): void {

  }

  sideBarToggler() {
    this.sideBarOpen = !this.sideBarOpen;
  }

}
