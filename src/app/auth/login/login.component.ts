import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterLink, Router } from '@angular/router';
import { HttpClientModule } from '@angular/common/http';
import { AuthService } from '../auth.service';
import { CommonModule } from '@angular/common';
import { NotifyService } from '../../shared/services/notify.service';
import { LoaderService } from '../../shared/services/loader.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [RouterLink, ReactiveFormsModule, HttpClientModule, FormsModule, CommonModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {
  loading: boolean = false;

  constructor
  (
    private auth: AuthService,
    private router:Router,
    private notify:NotifyService,
    private loaderService:LoaderService,
  )
  {

  }

  loginForm = new FormGroup({
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', [Validators.required, Validators.minLength(6)])
  })

  submitLoginForm() {
    this.loaderService.show();
    let data = this.loginForm.value;
    this.auth.login(data).subscribe({
      next: (res) => {
        localStorage.setItem('user', JSON.stringify(res)); //set user to localstorage
        if(this.auth.isAdmin()) this.router.navigate(['/admin/dashboard']); //redirect to dashboard
        else
        this.router.navigate(['/']); //redirect to dashboard
        this.notify.showSuccess("Welcome to my blog!");
      },
      error: (err) => {
        console.log(err);
        this.loaderService.hide();
        this.notify.showError(err.error.message);
      },
      complete: () => {
        this.loaderService.hide();
      }
    });
  }
}
