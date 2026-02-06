import { inject } from '@angular/core';
import { Router, type CanActivateFn } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { UserRole } from '../models/user.model';

export const roleGuard = (allowedRoles: UserRole[]): CanActivateFn => {
  return (route, state) => {
    const authService = inject(AuthService);
    const router = inject(Router);
    
    const currentUser = authService.currentUser();
    
    if (!currentUser) {
      return router.createUrlTree(['/auth/login']);
    }
    
    if (allowedRoles.includes(currentUser.role)) {
      return true;
    }
    
    return router.createUrlTree(['/dashboard']);
  };
};
