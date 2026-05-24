import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AccessLoginGuard {
  constructor(
    private router: Router,
  ) { }

  canActivate(): boolean {
    let user = JSON.parse(localStorage.getItem('user') || '{}');
    if (user && user.token && this.isAdmin()) {
      this.router.navigate(['/admin/dashboard']);
      return false;
    } else if (user && user.token && !this.isAdmin()) {
      this.router.navigate(['/']);
      return false;
    }else {
      return true;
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
}
