import { Component, OnInit } from '@angular/core';
import { AuthService } from "../../services/auth.service";
import { Router } from "@angular/router";

@Component({
  selector: 'login', // upewnij się, że w app.component.html używasz <login></login>
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {

  public credentials = {
    login: '',
    password: ''
  };

  // Nowe właściwości dla lepszego UX
  public loading = false;
  public errorMessage = '';

  constructor(public authService: AuthService,
              private router: Router) {
  }

  ngOnInit(): void {
    // Jeśli użytkownik jest już zalogowany, przekieruj go od razu do sklepu
    if (this.authService.isLoggedIn()) {
      this.router.navigate(['/shop']);
    }
  }

  signIn() {
    // Resetujemy stan przed próbą logowania
    this.errorMessage = '';
    this.loading = true;

    this.authService.authenticate(this.credentials).subscribe({
      next: (result) => {
        if (result) {
          // Sukces: czyścimy pola i przekierowujemy
          this.credentials = { login: '', password: '' };
          this.router.navigate(['/shop']); // Przekierowanie do sklepu po zalogowaniu
        } else {
          // Błędne dane (ale serwer odpowiedział)
          this.errorMessage = 'Nieprawidłowy login lub hasło.';
        }
        this.loading = false;
      },
      error: (err) => {
        // Błąd połączenia lub błąd serwera (np. 500)
        this.errorMessage = 'Błąd połączenia z serwerem. Spróbuj ponownie później.';
        this.loading = false;
        console.error('Login error:', err);
      }
    });
  }
}
