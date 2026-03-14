import { Component } from '@angular/core';
import { AuthService } from '../../services/auth.service'; // Sprawdź czy ścieżka do serwisu jest poprawna

@Component({
  selector: 'home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {

  // Wstrzykujemy AuthService w konstruktorze
  constructor(private authService: AuthService) {}

  // Tworzymy getter, który będzie używany w pliku HTML
  get isLoggedIn(): boolean {
    return this.authService.isLoggedIn();
  }
}
