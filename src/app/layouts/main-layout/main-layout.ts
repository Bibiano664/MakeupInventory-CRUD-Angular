import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from '../../components/navbar/navbar';
import { Sidebar } from '../../components/sidebar/sidebar';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [RouterOutlet, Navbar, Sidebar],
  templateUrl: './main-layout.html'
})
export class MainLayout {
  sidebarOpen = false;

  constructor(public readonly authService: AuthService) {}

  logout(): void {
    this.authService.logout();
  }
}
