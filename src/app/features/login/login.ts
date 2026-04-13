import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  standalone: true,
  selector: 'app-login',
  imports: [FormsModule, CommonModule],
  template: `
  <div class="container d-flex justify-content-center align-items-center vh-100">
    <div class="card p-4 shadow" style="width: 350px;">
      <h3 class="text-center mb-3">Login</h3>

      <input class="form-control mb-2" [(ngModel)]="username" placeholder="Username" />
      <input class="form-control mb-3" [(ngModel)]="password" type="password" placeholder="Password" />

      <button class="btn btn-primary w-100" (click)="login()">Login</button>

      <div *ngIf="error" class="text-danger mt-2 text-center">
        Invalid credentials
      </div>
    </div>
  </div>
  `
})
export class LoginComponent {

  username = '';
  password = '';
  error = false;

  constructor(private router: Router) {}

  login() {
    if (this.username === 'admin' && this.password === 'admin') {
      localStorage.setItem('loggedIn', 'true');
      this.router.navigate(['/dashboard']);
    } else {
      this.error = true;
    }
  }
}