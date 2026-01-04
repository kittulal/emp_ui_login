import { Injectable } from '@angular/core';
import { HttpEvent, HttpHandler, HttpInterceptor, HttpRequest } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable()
export class AppLoginHttpInterceptor implements HttpInterceptor {
  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    // Add headers only for POST requests to the login endpoint
    if (req.method === 'POST' && req.url.includes('/auth/login')) {
      const cloned = req.clone({
        setHeaders: {
          'Content-Type': 'application/jsonst',
          // Add more headers as needed
        }
      });
      return next.handle(cloned);
    }
    return next.handle(req);
  }
}
