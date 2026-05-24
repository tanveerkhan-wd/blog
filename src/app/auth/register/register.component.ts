import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormGroup, FormControl, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink, Router } from '@angular/router';
import { NotifyService } from '../../shared/services/notify.service';
import { LoaderService } from '../../shared/services/loader.service';
import { AuthService } from '../auth.service';


@Component({
  selector: 'app-register',
  standalone: true,
  imports: [RouterLink, FormsModule, ReactiveFormsModule, CommonModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.scss'
})
export class RegisterComponent {
  loading: boolean = false;

  constructor
  (
    private router:Router,
    private notify:NotifyService,
    private loader:LoaderService,
    private auth:AuthService,
  )
  {

  }

  registerForm = new FormGroup({
    name: new FormControl('', [Validators.required]),
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', [Validators.required, Validators.minLength(6)]),
    confirmPassword: new FormControl('', [Validators.required, Validators.minLength(6)])
  })

  submitRegForm() {
    if(this.registerForm.value.password != this.registerForm.value.confirmPassword) {
      this.notify.showError("Confirm Passwords  not matched!");
      return;
    }
    this.loader.show();
    let data = this.registerForm.value;
    this.auth.register(data).subscribe({
      next: (res) => {
        console.log('User',res);
        this.notify.showSuccess('User Registered Successfully');
      },
      error: (err) => {
        console.log('Error',err);
        this.notify.showError('Error while registering user');
      },
      complete: () => {
        this.loader.hide();
        this.router.navigate(['/auth/login']);
      }
    });
  }
}
