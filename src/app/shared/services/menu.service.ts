import { Injectable, signal } from '@angular/core';

export interface MenuItem {
  id: string;
  label: string;
  route: string;
  icon?: string;
}

@Injectable({
  providedIn: 'root'
})
export class MenuService {
  menuItems = signal<MenuItem[]>([
    { id: 'dashboard', label: 'Dashboard', route: '/dashboard' },
    { id: 'profile', label: 'Profil', route: '/profile' },
    { id: 'settings', label: 'Ustawienia', route: '/settings' }
  ]);
  
  addMenuItem(item: MenuItem): void {
    this.menuItems.update(items => [...items, item]);
  }
  
  removeMenuItem(id: string): void {
    this.menuItems.update(items => items.filter(item => item.id !== id));
  }
}
