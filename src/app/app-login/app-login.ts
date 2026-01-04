import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { AuthService } from '../app-services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './app-login.html',
  styleUrls: ['./app-login.css'],
})
export class AppLogin {
  userLogin: any = {
    username: '',
    password: ''
  };

  // constructor(private router: Router) {}
  router = inject(Router);
  httpClient = inject(HttpClient);
  authService = inject(AuthService);



  userLoginApiMethod(){
    console.log('Logging in with', this.userLogin);
    // The interceptor will handle headers for this call
    return this.httpClient.post('http://localhost:8080/app-sigma/auth/login', this.userLogin).subscribe((response) => {
      console.log('User Login API Response:', response);
      this.authService.setAuth(response);
      this.router.navigateByUrl('/employee-list');
    }, (error) => {      
      console.error('User Login API Error:', error);
      alert('Invalid credentials');
    });
  }
}
