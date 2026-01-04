import { inject } from '@angular/core';
import { Router, CanActivateFn } from '@angular/router';

export const appAuthGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  if(!localStorage.getItem('token')){
    router.navigateByUrl('/login');
    return false;
  }
  return true;
};
