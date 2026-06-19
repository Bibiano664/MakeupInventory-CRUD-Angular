import { Component, EventEmitter, Input, Output } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

interface MenuItem {
  label: string;
  icon: string;
  route: string;
}

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './sidebar.html'
})
export class Sidebar {
  @Input() open = false;
  @Output() closeSidebar = new EventEmitter<void>();

  menuItems: MenuItem[] = [
    { label: 'Dashboard', icon: '▣', route: '/dashboard' },
    { label: 'Productos', icon: '✦', route: '/products' },
    { label: 'Inventario', icon: '↕', route: '/inventory' },
    { label: 'Perfil', icon: '☺', route: '/profile' }
  ];
}
