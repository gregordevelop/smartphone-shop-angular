import { Component } from '@angular/core';
import { AuthService } from "../../services/auth.service";
import { Router } from "@angular/router";

@Component({
  selector: 'app-signup',
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.css']
})
export class SignupComponent {

  public credentials = {
    email: '',
    password: '',
    name: ''
  };

  public confirmPassword = ''; // Dodatkowe pole do weryfikacji
  public loading = false;
  public errorMessage = '';

  constructor(private authService: AuthService, private router: Router) { }

  create() {
    // 1. Prosta walidacja
    if (!this.credentials.email || !this.credentials.password || !this.credentials.name) {
      this.errorMessage = 'Proszę wypełnić wszystkie pola.';
      return;
    }

    if (this.credentials.password !== this.confirmPassword) {
      this.errorMessage = 'Hasła nie są identyczne.';
      return;
    }

    if (this.credentials.password.length < 5) {
      this.errorMessage = 'Hasło musi mieć co najmniej 5 znaków.';
      return;
    }

    this.loading = true;
    this.errorMessage = '';

    // 2. Wywołanie serwisu
    this.authService.createOrUpdate(this.credentials).subscribe({
      next: (result) => {
        // Po udanej rejestracji automatycznie logujemy lub kierujemy do logowania
        this.router.navigate(['/login']);
        this.loading = false;
      },
      error: (err) => {
        this.errorMessage = 'Błąd rejestracji. Możliwe, że ten email jest już zajęty.';
        this.loading = false;
        console.error(err);
      }
    });
  }
}
