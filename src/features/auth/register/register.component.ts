import { Component, signal } from '@angular/core';
import {
  email,
  form,
  FormField,
  FormRoot,
  minLength,
  required,
  validate,
} from '@angular/forms/signals';
import { NgTemplateOutlet } from '@angular/common';
import { RouterLink } from '@angular/router';
interface RegisterModel {
  fullName: string;
  email: string;
  password: string;
  confirmPassword: string;
  phone: string;
  acceptCharter: boolean;
}

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormField, FormRoot, NgTemplateOutlet, RouterLink],
  templateUrl: './register.component.html',
})
export class RegisterComponent {
  readonly showPassword = signal(false);
  readonly showConfirmPassword = signal(false);

  readonly registerModel = signal<RegisterModel>({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    phone: '',
    acceptCharter: true,
  });

  readonly registerForm = form(
    this.registerModel,
    (path) => {
      required(path.fullName, { message: 'Please enter your full name.' });

      required(path.email, { message: 'Please enter your email address.' });
      email(path.email, { message: 'Please enter a valid email address.' });

      required(path.password, { message: 'Please enter a password.' });
      minLength(path.password, 8, { message: 'Use at least 8 characters.' });

      required(path.confirmPassword, { message: 'Please confirm your password.' });
      validate(path.confirmPassword, ({ value, valueOf }) => {
        const password = valueOf(path.password);
        const confirmPassword = value();

        return password && confirmPassword && password !== confirmPassword
          ? { kind: 'passwordMismatch', message: 'Passwords do not match.' }
          : null;
      });

      required(path.acceptCharter, {
        message: 'Please accept the Maison Charter to continue.',
      });
    },
    {
      submission: {
        action: async (field) => {
          const { confirmPassword, acceptCharter, ...payload } = field().value();
          console.log('Register payload', payload); // TODO: call your auth service
        },
      },
    },
  );

  togglePassword(): void {
    this.showPassword.update((v) => !v);
  }

  toggleConfirmPassword(): void {
    this.showConfirmPassword.update((v) => !v);
  }
  GoogleSignIn(){
	
  }
}
