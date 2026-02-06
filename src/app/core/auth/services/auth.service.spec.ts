import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { Router } from '@angular/router';
import { AuthService } from './auth.service';
import { TokenService } from './token.service';
import { environment } from '@environments/environment';
import { AuthResponse, User, UserRole } from '../models/user.model';

describe('AuthService', () => {
  let service: AuthService;
  let httpMock: HttpTestingController;
  let tokenService: TokenService;
  let router: Router;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [
        AuthService,
        TokenService,
        {
          provide: Router,
          useValue: { navigate: jest.fn() }
        }
      ]
    });

    service = TestBed.inject(AuthService);
    httpMock = TestBed.inject(HttpTestingController);
    tokenService = TestBed.inject(TokenService);
    router = TestBed.inject(Router);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should set user signal on successful login', (done) => {
    const credentials = { email: 'test@example.com', password: 'password' };
    const mockResponse: AuthResponse = {
      user: { id: '1', email: 'test@example.com', name: 'Test User', role: UserRole.USER },
      token: 'mock-token'
    };

    jest.spyOn(tokenService, 'setToken');

    service.login(credentials).subscribe({
      next: (response) => {
        expect(response).toEqual(mockResponse);
        expect(service.currentUser()).toEqual(mockResponse.user);
        expect(tokenService.setToken).toHaveBeenCalledWith('mock-token');
        done();
      }
    });

    const req = httpMock.expectOne(`${environment.apiUrl}/auth/login`);
    expect(req.request.method).toBe('POST');
    req.flush(mockResponse);
  });

  it('should set isAuthenticated to true when user is logged in', () => {
    const mockUser: User = {
      id: '1',
      email: 'test@example.com',
      name: 'Test User',
      role: UserRole.USER
    };

    service.currentUser.set(mockUser);
    expect(service.isAuthenticated()).toBe(true);
  });

  it('should set isAuthenticated to false when user is null', () => {
    service.currentUser.set(null);
    expect(service.isAuthenticated()).toBe(false);
  });

  it('should clear user and token on logout', () => {
    jest.spyOn(tokenService, 'clearToken');
    jest.spyOn(router, 'navigate');

    service.currentUser.set({
      id: '1',
      email: 'test@example.com',
      name: 'Test User',
      role: UserRole.USER
    });

    service.logout();

    expect(service.currentUser()).toBeNull();
    expect(tokenService.clearToken).toHaveBeenCalled();
    expect(router.navigate).toHaveBeenCalledWith(['/auth/login']);
  });
});
