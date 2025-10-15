import { Route } from '@angular/router';
import { Login } from './auth/login/login';
import { Register } from './auth/register/register';
import { Home } from './home/home';

export const appRoutes: Route[] = [
  {
    path: 'admin',
    loadChildren: () => import('admin/Routes').then((m) => m!.remoteRoutes),
  },
  {
    path: 'passenger',
    loadChildren: () => import('passenger/Routes').then((m) => m!.remoteRoutes),
  },
  {
    path: 'owner',
    loadChildren: () => import('owner/Routes').then((m) => m!.remoteRoutes),
  },
  {
    path:'login',
    component:Login
  },
  {
    path:'register',
    component:Register
  },
  {
    path:'home',
    component:Home
  },
  {
    path: '',
    redirectTo:'login',
    pathMatch:'full'
  },
];
