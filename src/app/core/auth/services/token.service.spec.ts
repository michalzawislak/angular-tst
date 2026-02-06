import { TestBed } from '@angular/core/testing';
import { TokenService } from './token.service';

describe('TokenService', () => {
  let service: TokenService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [TokenService]
    });
    service = TestBed.inject(TokenService);
    localStorage.clear();
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should store token in localStorage', () => {
    const token = 'test-token';
    service.setToken(token);
    expect(localStorage.getItem('auth_token')).toBe(token);
  });

  it('should retrieve token from localStorage', () => {
    const token = 'test-token';
    localStorage.setItem('auth_token', token);
    expect(service.getToken()).toBe(token);
  });

  it('should return null when no token is stored', () => {
    expect(service.getToken()).toBeNull();
  });

  it('should clear token from localStorage', () => {
    const token = 'test-token';
    service.setToken(token);
    expect(service.getToken()).toBe(token);
    
    service.clearToken();
    expect(service.getToken()).toBeNull();
  });

  it('should return true when token exists', () => {
    service.setToken('test-token');
    expect(service.hasToken()).toBe(true);
  });

  it('should return false when no token exists', () => {
    expect(service.hasToken()).toBe(false);
  });
});
