import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private headers = new HttpHeaders({
    'Content-Type': 'application/json',
    'Authorization': 'Bearer ' + localStorage.getItem('user.token')
  });

  constructor(
    private http: HttpClient
  ) { }

  get(apiEndPoint:string): Observable<any>
  {
    console.log('user', localStorage.getItem('user.token'));
    return this.http.get(apiEndPoint, { headers: this.headers });
  }

  post(data:any, apiEndPoint:string): Observable<any>
  {
    return this.http.post(apiEndPoint, data, { headers: this.headers });
  }

}
