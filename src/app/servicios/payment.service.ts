import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { catchError, map } from 'rxjs/operators';
import { environment } from './../../environments/environment';
import { handleError } from '@utils/error-handler';
import { isBrowser } from '@utils/platform';

@Injectable({
  providedIn: 'root'
})
export class PaymentService {
  private _http = inject(HttpClient);

  private url = 'pay/';

  payInscripcion(form: unknown, total: number) {

    const apiURL = `${environment.backendApiUrl}${this.url}pay`;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return this._http.post<any>(`${apiURL}`, JSON.stringify({"courses": form, total}))
      .pipe(
        map(response=> {
          if (response.success) {
            if (isBrowser()) window.open(response.url, '_blank');
            console.log('payService payInscripcion', response);
          }
          return response;
        }),
        catchError(handleError)
      );
  }

  registerPayment(result: unknown) {
    const apiURL = `${environment.backendApiUrl}${this.url}registerPay`;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return this._http.post<any>(`${apiURL}`, JSON.stringify(result))
      .pipe(
        map(response=> {
          if (response.success) {
            console.log('payService payInscripcion', response);
          }
          return response;
        }),
        catchError(handleError)
      );
  }


}
