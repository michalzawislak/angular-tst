import { HttpInterceptorFn, HttpEvent } from '@angular/common/http';
import { inject } from '@angular/core';
import { Observable } from 'rxjs';
import { MockApiService } from '../services/mock-api.service';
import { environment } from '@environments/environment';

export const mockApiInterceptor: HttpInterceptorFn = (req, next) => {
  const mockService = inject(MockApiService);
  
  if (environment.useMockApi && mockService.shouldMock(req.url)) {
    return mockService.handleRequest(req) as Observable<HttpEvent<unknown>>;
  }
  
  return next(req);
};
