import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { BsDropdownModule } from 'ngx-bootstrap/dropdown';
import { AuthService } from '../../auth/auth.service';
import { LoaderService } from '../../shared/services/loader.service';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, FormsModule, BsDropdownModule],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.scss'
})
export class SidebarComponent {
  constructor (
    private authService: AuthService,
    private loader: LoaderService
  )
  { }

  logout() {
    this.loader.show();
    this.authService.logout();
    this.loader.hide();
  }
}
