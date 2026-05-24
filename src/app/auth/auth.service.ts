import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Router } from '@angular/router';

import { ApiUrl, Auth } from '../constant/constant';
import { NotifyService } from '../shared/services/notify.service';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  constructor(
    private http: HttpClient,
    private router: Router,
    private notify: NotifyService
  ) { }

  login(data:any): Observable<any>
  {
    return this.http.post(ApiUrl + Auth.login, data);
  }

  register(data:any): Observable<any>
  {
    console.log(data);
    return this.http.post(ApiUrl + Auth.register, data);
  }

  canActivate(): boolean {
    if (localStorage.getItem('user') && this.isAdmin()) {
      return true;
    } else {
      return false;
    }
  }

  isAdmin(): boolean {
    let user = JSON.parse(localStorage.getItem('user') || '{}');
    if (user.user && user.user.user_type===1) {
      return true;
    } else {
      return false;
    }
  }

  isAuthActive(): boolean {
    let user = JSON.parse(localStorage.getItem('user') || '{}');
    if (user.user) {
      return true;
    } else {
      return false;
    }
  }

  logout() {
    localStorage.removeItem('user');
    this.router.navigate(['/']);
    this.notify.showSuccess('Logout Successfully');
  }
}
