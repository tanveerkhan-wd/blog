import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ApiUrl, Header } from '../../constant/constant';

@Injectable({
  providedIn: 'root'
})
export class HeaderService {

  constructor(private http: HttpClient) { }

  owner(): Observable<any>
  {
    let data = this.http.get(ApiUrl+Header.owner_get);
    console.log(data);
    return data;
  }
}
