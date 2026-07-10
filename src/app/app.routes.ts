import { Routes } from '@angular/router';

import { Clientes } from './clientes/clientes';
import { Productos } from './productos/productos';
import { Ventas } from './ventas/ventas';
import { Login } from './login/login';

export const routes: Routes = [
  { path: 'login', component: Login },
  { path: 'clientes', component: Clientes },
  { path: 'productos', component: Productos },
  { path: 'ventas', component: Ventas },
  { path: '', redirectTo: 'login', pathMatch: 'full' }
];