import { Injectable, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Router } from '@angular/router';
import { User, LoginRequest } from '../interfaces/user.interface';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly router = inject(Router);
  private readonly storageKey = 'makeupinventory_user';

  login(credentials: LoginRequest): boolean {
    if (!credentials.email || !credentials.password) {
      return false;
    }

    const user: User = {
      id: 1,
      name: 'Jesús Bibiano',
      email: credentials.email,
      role: 'Administrador'
    };

    if (this.isBrowser()) {
      localStorage.setItem(this.storageKey, JSON.stringify(user));
    }

    return true;
  }

  logout(): void {
    if (this.isBrowser()) {
      localStorage.removeItem(this.storageKey);
    }
    this.router.navigate(['/login']);
  }

  getCurrentUser(): User | null {
    if (!this.isBrowser()) {
      return null;
    }

    const savedUser = localStorage.getItem(this.storageKey);
    return savedUser ? JSON.parse(savedUser) as User : null;
  }

  isAuthenticated(): boolean {
    return !!this.getCurrentUser();
  }

  private isBrowser(): boolean {
    return isPlatformBrowser(this.platformId);
  }
}
