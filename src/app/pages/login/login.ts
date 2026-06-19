import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth';
import { LoginRequest } from '../../interfaces/user.interface';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.html'
})
export class LoginComponent {
  credentials: LoginRequest = { email: 'admin@makeupinventory.com', password: '123456' };
  errorMessage = '';

  constructor(private readonly authService: AuthService, private readonly router: Router) {}

  login(): void {
    const loggedIn = this.authService.login(this.credentials);
    if (loggedIn) {
      this.router.navigate(['/dashboard']);
      return;
    }
    this.errorMessage = 'Ingresa correo y contraseña para continuar.';
  }
}
