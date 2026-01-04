import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private token: string | null = null;
  private username: string | null = null;
  private roles: string[] = [];

  setAuth(response: any) {
    this.token = response.token;
    this.username = response.username;
    this.roles = response.roles;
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
    this.roles = [];
  }

  getRoles(): string[] {
    return this.roles;
  }
}
