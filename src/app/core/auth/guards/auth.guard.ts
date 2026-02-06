import { inject } from '@angular/core';
import { Router, type CanActivateFn } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { TokenService } from '../services/token.service';

export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const tokenService = inject(TokenService);
  const router = inject(Router);
  
  const isAuth = authService.isAuthenticated();
  const hasToken = tokenService.hasToken();
  
  console.log('🛡️ Auth Guard:', {
    url: state.url,
    isAuthenticated: isAuth,
    hasToken: hasToken,
    currentUser: authService.currentUser()
  });
  
  if (isAuth || hasToken) {
    return true;
  }
  
  console.log('❌ Auth Guard: Redirecting to login');
  return router.createUrlTree(['/auth/login'], {
    queryParams: { returnUrl: state.url }
  });
};
