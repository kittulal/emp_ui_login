import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [],
  templateUrl: './app-header.html',
  styleUrls: ['./app-header.css'],
})
export class AppHeader {
  router = inject(Router);
  onLogout(){
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    location.href = '/login';
  }
}
