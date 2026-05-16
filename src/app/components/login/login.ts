import { Component, inject, OnInit, signal } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth-service';
import { Client } from '../../models/utilisateur';
import { email } from '@angular/forms/signals';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, RouterLink, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login implements OnInit {
  authservice = inject(AuthService)
  private fb = inject(FormBuilder)
  private router = inject(Router)

  loginForm!: FormGroup
  currentUser: Client | null = null

  showPwd = signal(false);


  ngOnInit(): void {
    this.loginForm = this.fb.nonNullable.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    })
  }

  async onSubmit() {
    const res = await this.authservice.login(this.loginForm.value);

    this.authservice.setUser(res);

    if (res.role === 'CLIENT') {
      this.router.navigate(['/catalogue']);
    }
    else if (res.role === 'LIVREUR') {
      this.router.navigate(['/livreur']);
    }
    else if (res.role === 'PREPARATEUR') {
      this.router.navigate(['/preparateur']);
    }
    else if (res.role === 'ADMIN') {
      this.router.navigate(['/admin']);
    }
    else {
      alert('Login failed');
    }
  }

  get email() {
    return this.loginForm.get('email');
  }

  get password() {
    return this.loginForm.get('password');
  }



}
