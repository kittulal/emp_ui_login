import { Routes } from '@angular/router';
import { AppEmpGrid } from './app-emp-grid/app-emp-grid';
import { AppHome } from './app-home/app-home';
import { AppLogin } from './app-login/app-login';
import { appAuthGuard } from './auth-guards/app-auth-guard';
import { App } from './app';

export const routes: Routes = [   
    {
        path: '',
        component: AppLogin
    },
    {
        path: 'login',
        component: AppLogin
    },
    {
        path: 'employee-list',
        component: AppEmpGrid,
        canActivate: [appAuthGuard]
    }
];
