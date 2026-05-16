import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrls: ['./login.scss']
})
export class LoginComponent {
  mode: 'login' | 'signup' = 'login';

  loginData = {
    username: '',
    password: ''
  };

  signupData = {
    username: '',
    email: '',
    password: '',
    confirmPassword: ''
  };

  constructor(private api: ApiService, private router: Router) {}

  setMode(newMode: 'login' | 'signup') {
    this.mode = newMode;
  }

login() {
  const users = JSON.parse(localStorage.getItem('users') || '[]');

  const user = users.find((u: any) =>
    u.username === this.loginData.username &&
    u.password === this.loginData.password
  );

  if (user) {
    localStorage.setItem('currentUser', JSON.stringify(user));
    this.router.navigate(['/accessoires']);
  } else {
    alert('Nom d’utilisateur ou mot de passe incorrect');
  }
}
signup() {
  if (this.signupData.password !== this.signupData.confirmPassword) {
    alert('Les mots de passe ne correspondent pas');
    return;
  }

  const users = JSON.parse(localStorage.getItem('users') || '[]');

  const existingUser = users.find((u: any) =>
    u.username === this.signupData.username ||
    u.email === this.signupData.email
  );

  if (existingUser) {
    alert('Cet utilisateur existe déjà');
    return;
  }

  const newUser = {
    username: this.signupData.username,
    email: this.signupData.email,
    password: this.signupData.password
  };

  users.push(newUser);

  localStorage.setItem('users', JSON.stringify(users));

  alert('Inscription réussie !');

  this.setMode('login');
}
}

