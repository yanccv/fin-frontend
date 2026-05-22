import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { catchError } from 'rxjs/operators';
// import { Observable } from 'rxjs/Rx';
import { Observable } from 'rxjs';
import { environment } from './../../environments/environment';
import { RestApi } from '../interfaces/common/rest-api';
import { handleError } from '@utils/error-handler';

@Injectable({
  providedIn: 'root'
})
export class CoursesService {
  private _http = inject(HttpClient);


  private url = 'course/';

  constructor() {

    console.log(environment.backendApiUrl);
    
  }

  list(id = null): Observable<RestApi> {
    console.log('id in service ', id);
    // let apiURL = `${this.url}list` + (id == 0 ? `/0` : '');
    const apiURL = `${environment.backendApiUrl}${this.url}publish` + (id == null ? '' : `/` +(id == 0 ? `0` : id));
    console.log(apiURL);
    
    return this._http.get<RestApi>(apiURL)
    .pipe(
      catchError(handleError)
    );
  }
  


}
