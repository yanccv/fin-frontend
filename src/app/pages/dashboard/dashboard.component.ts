import { Component, OnInit } from '@angular/core';
import { AuthService } from "@servicios/auth.service";
import { Router } from '@angular/router';
@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {

  public sideBarOpen = false;
  constructor(
    private _authService: AuthService,
    private _router: Router

  ) {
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
