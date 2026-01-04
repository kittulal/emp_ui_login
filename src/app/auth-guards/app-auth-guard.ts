import { inject } from '@angular/core';
import { Router, CanActivateFn } from '@angular/router';
import { AuthService } from '../app-services/auth.service'; // Import AuthService

export const appAuthGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  const authService = inject(AuthService); // Inject AuthService  
  console.log('Auth Guard Invoked');
  if (authService.getToken() &&
    authService.getRoles()[0] == 'ROLE_ADMIN' || authService.getRoles()[0] == 'ROLE_USER') {
    return true;
  } else {
    alert('Access Denied. Please login with valid user/credentials.');
    router.navigateByUrl('/login');
    return false;
  }
};