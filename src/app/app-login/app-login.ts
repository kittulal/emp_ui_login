import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';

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

  onLogin(){
    if(this.userLogin.username == 'admin' 
      && this.userLogin.password == 'password'){      
      console.log('Logging in with', this.userLogin);
      this.router.navigateByUrl('/employee-list');
    }else{
      alert('Invalid credentials');
    }
  }

  userLoginApiMethod(){
    console.log('Logging in with', this.userLogin);
    return this.httpClient.post('https://fakestoreapi.com/auth/login', this.userLogin).subscribe((response) => {
      console.log('User Login API Response:', response);
      localStorage.setItem('token', (response as any).token);
      localStorage.setItem('username', this.userLogin.username);
      this.router.navigateByUrl('/employee-list');
    }, (error) => {      
      console.error('User Login API Error:', error);
      alert('Invalid credentials');
    });
  }
//   {
//   "username": "mor_2314",
//   "password": "83r5^_"
// }
}
