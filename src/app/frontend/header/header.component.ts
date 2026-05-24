import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { HeaderService } from '../services/header.service';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../auth/auth.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule,RouterLink, RouterLinkActive],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
  providers: [HeaderService],
})
export class HeaderComponent {

  ownrObj: any = {};
  isAuthActive: boolean = false;

  constructor
  (
    private owner: HeaderService,
    private auth: AuthService
  )
  {
    owner.owner().subscribe((data) => {
      this.ownrObj = data;
    });
  }

  ngOnInit() {
    this.isAuthActive = this.auth.isAuthActive();
  }

  logout() {
    this.auth.logout();
    this.isAuthActive = false;
  }
}
