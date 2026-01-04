import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private token: string | null = null;
  private username: string | null = null;

  setAuth(token: string, username: string) {
    this.token = token;
    this.username = username;
  }

  getToken(): string | null {
    return this.token;
  }

  getUsername(): string | null {
    return this.username;
  }

  clearAuth() {
    this.token = null;
    this.username = null;
  }
}
