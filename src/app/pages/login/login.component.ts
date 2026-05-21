import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '@servicios/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit {

  constructor(
    private _authService: AuthService,
    private _router: Router

  ) {
    console.log('loggedInUserValue', this._authService.loggedInUserValue);

    // if (this._authService.loggedInUserValue !== false)
  }

  ngOnInit(): void {
  }

}
