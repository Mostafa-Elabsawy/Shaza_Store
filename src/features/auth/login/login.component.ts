import { Component, signal } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { RouterLink } from '@angular/router';
import { email, form, FormField, FormRoot, required } from '@angular/forms/signals';

interface LoginModel {
  email: string;
  password: string;
  rememberMe: boolean;
}

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormField, FormRoot, NgTemplateOutlet, RouterLink],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent {
  readonly showPassword = signal(false);

  readonly loginModel = signal<LoginModel>({
    email: '',
    password: '',
    rememberMe: false,
  });

  readonly loginForm = form(
    this.loginModel,
    (path) => {
      required(path.email, { message: 'Please enter your email address.' });
      email(path.email, { message: 'Please enter a valid email address.' });

      required(path.password, { message: 'Please enter your password.' });
    },
    {
      submission: {
        action: async (field) => {
          const payload = field().value();
          console.log('Login payload', payload); // TODO: call your auth service
        },
      },
    },
  );

  togglePassword(): void {
    this.showPassword.update((v) => !v);
  }

  GoogleSignIn(): void {
    // TODO: integrate Google authentication
  }
}
