import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map } from 'rxjs/operators';
import { environment } from './../../environments/environment';


@Injectable({
  providedIn: 'root'
})
export class UniversitiesService {

  private url: string = 'university/';
  constructor(private _http: HttpClient) { }

  saveUniversity(form) {
    let apiURL = `${environment.backendApiUrl}${this.url}update`;
    return this._http.put<any>(`${apiURL}`, JSON.stringify(form))
      .pipe(map(response=> {
        if (response.success) {
          console.log('saveUniversity', response);
        }
        return response;
      }));
  }
}
