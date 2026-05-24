import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiUrl, Owner } from '../../constant/constant';
import { ApiService } from './api.service';
@Injectable({
  providedIn: 'root'
})
export class OwnerDetailsService {

  constructor(
    private apiService: ApiService
  ) { }

  update(data:any): Observable<any>
  {
    const url = ApiUrl + Owner.owner;
    return this.apiService.post(data, url);
  }

  get(): Observable<any>
  {
    const url = ApiUrl + Owner.getOwner;
    return this.apiService.get(url);
  }

}
