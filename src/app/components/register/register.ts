import { Component, inject, OnInit } from '@angular/core';
import { AuthService } from '../../services/auth-service';
import { Router, RouterLink } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule,RouterLink],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register implements OnInit {
  private authservice = inject(AuthService)
  private router = inject(Router)
  private fb = inject(FormBuilder)
  registerForm!: FormGroup

  ngOnInit(): void {
    this.registerForm = this.fb.nonNullable.group({
      nom: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      adresse: ['', Validators.required],
      tel: ['', Validators.required]
    })
  }

  async onSubmit() {
    const client = {
      ...this.registerForm.value,
      role: 'CLIENT'
    };

    const res = await this.authservice.register(client);

    alert('Compte créé avec succès!');
    this.router.navigate(['/login']);
  }

  get email() {
    return this.registerForm.get('email');
  }

  get password() {
    return this.registerForm.get('password');
  }

  get nom() {
    return this.registerForm.get('nom');
  }

}
