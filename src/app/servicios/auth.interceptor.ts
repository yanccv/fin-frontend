import { Injectable, inject } from '@angular/core';
import { HttpRequest, HttpHandler, HttpEvent, HttpInterceptor, HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { AuthService } from "./auth.service";
import { catchError, tap } from 'rxjs/operators';
import { safeLocalStorage } from '@utils/platform';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {
  private _authService = inject(AuthService);


  intercept(request: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    const loggedInUser = this._authService.loggedInUserValue;
    if (loggedInUser) {
      const token = safeLocalStorage.getItem('token');
      if (token) {
          request = request.clone({
              setHeaders: {
                  Authorization: `Bearer ${token}`
              }
          });
        }
    }
    return next.handle(request).pipe(
      tap(event => {
        if (event instanceof HttpResponse) {
          const renewedToken = event.headers.get('X-Renewed-Token');
          if (renewedToken) {
            console.log('Token renovado por el backend');
            safeLocalStorage.setItem('token', renewedToken);
          }
        }
      }),
      catchError((error: HttpErrorResponse) => {
        console.log('Error Https', error.status);

        if (error.status === 401) {
          console.log('Error Backend 401');
          this._authService.logoutUser();
          // Perform your action for 401 error here
        }
        if (error.status === 405 || error.status === 403) {
          console.log('Error 405');
          this._authService.logoutUser();
          // Perform your action for 401 error here
        }
        if (error.status === 500) {
          console.log('Error 500');
          // Perform your action for 500 error here
        }
        return throwError(() => error);
      })
    );
  }
}
