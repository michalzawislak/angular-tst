import { Injectable } from '@angular/core';
import { HttpRequest, HttpResponse, HttpEvent } from '@angular/common/http';
import { Observable, of, delay } from 'rxjs';
import { User, UserRole, AuthResponse } from '../../auth/models/user.model';

@Injectable({
  providedIn: 'root'
})
export class MockApiService {
  private mockUsers: User[] = [
    {
      id: '1',
      email: 'admin@example.com',
      name: 'Admin User',
      role: UserRole.ADMIN
    },
    {
      id: '2',
      email: 'user@example.com',
      name: 'Regular User',
      role: UserRole.USER
    }
  ];
  
  shouldMock(url: string): boolean {
    return url.includes('/api/');
  }
  
  handleRequest(req: HttpRequest<unknown>): Observable<HttpEvent<unknown>> {
    if (req.url.includes('/auth/login') && req.method === 'POST') {
      return this.handleLogin(req);
    }
    
    if (req.url.includes('/auth/me') && req.method === 'GET') {
      return this.handleGetCurrentUser(req);
    }
    
    return of(new HttpResponse({
      status: 404,
      body: { message: 'Mock endpoint not found' }
    }));
  }
  
  private handleLogin(req: HttpRequest<unknown>): Observable<HttpEvent<unknown>> {
    const body = req.body as { email: string; password: string };
    
    const user = this.mockUsers.find(u => u.email === body.email);
    
    if (user && body.password === 'password') {
      const response: AuthResponse = {
        user,
        token: 'mock-jwt-token-' + Date.now()
      };
      
      return of(new HttpResponse({
        status: 200,
        body: response
      })).pipe(delay(500));
    }
    
    return of(new HttpResponse({
      status: 401,
      body: { message: 'Nieprawidłowe dane logowania' }
    })).pipe(delay(500));
  }
  
  private handleGetCurrentUser(req: HttpRequest<unknown>): Observable<HttpEvent<unknown>> {
    const token = req.headers.get('Authorization');
    
    if (token && token.startsWith('Bearer mock-jwt-token')) {
      return of(new HttpResponse({
        status: 200,
        body: this.mockUsers[0]
      })).pipe(delay(300));
    }
    
    return of(new HttpResponse({
      status: 401,
      body: { message: 'Unauthorized' }
    }));
  }
}
