import { Injectable, inject, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, of } from 'rxjs';
import { tap, catchError, finalize } from 'rxjs/operators';

import { TokenService } from './token.service';
import { User, LoginCredentials, AuthResponse } from '../models/user.model';
import { environment } from '@environments/environment';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private http = inject(HttpClient);
  private tokenService = inject(TokenService);
  private router = inject(Router);
  
  currentUser = signal<User | null>(null);
  isAuthenticated = computed(() => this.currentUser() !== null);
  isLoading = signal(false);
  
  login(credentials: LoginCredentials): Observable<AuthResponse> {
    this.isLoading.set(true);
    
    return this.http.post<AuthResponse>(`${environment.apiUrl}/auth/login`, credentials)
      .pipe(
        tap(response => {
          this.tokenService.setToken(response.token);
          this.currentUser.set(response.user);
        }),
        finalize(() => this.isLoading.set(false))
      );
  }
  
  logout(): void {
    this.tokenService.clearToken();
    this.currentUser.set(null);
    this.router.navigate(['/auth/login']);
  }
  
  initAuth(): Observable<User | null> {
    if (!this.tokenService.hasToken()) {
      return of(null);
    }
    
    return this.http.get<User>(`${environment.apiUrl}/auth/me`)
      .pipe(
        tap(user => this.currentUser.set(user)),
        catchError(() => {
          this.logout();
          return of(null);
        })
      );
  }
}
