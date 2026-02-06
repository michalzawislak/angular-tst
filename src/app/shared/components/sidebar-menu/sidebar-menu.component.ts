import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { MenuService } from '@shared/services/menu.service';
import { AuthService } from '@core/auth/services/auth.service';

@Component({
  selector: 'app-sidebar-menu',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './sidebar-menu.component.html',
  styleUrl: './sidebar-menu.component.scss'
})
export class SidebarMenuComponent {
  private menuService = inject(MenuService);
  private authService = inject(AuthService);
  
  menuItems = this.menuService.menuItems;
  currentUser = this.authService.currentUser;
  
  logout(): void {
    this.authService.logout();
  }
}
