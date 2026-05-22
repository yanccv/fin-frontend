import { Component, OnInit, inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '@servicios/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit {
  private _authService = inject(AuthService);
  private _router = inject(Router);


  constructor() {
    console.log('loggedInUserValue', this._authService.loggedInUserValue);

    // if (this._authService.loggedInUserValue !== false)
  }

  ngOnInit(): void {
  }

}
