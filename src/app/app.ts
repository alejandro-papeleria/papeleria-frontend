import { Component } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink],
  template: `
    <!-- NAVBAR -->
    <nav class="navbar">
      <h2>Sistema Papelería</h2>

      <div>
        <a routerLink="/login">Login</a>
        <a routerLink="/clientes">Clientes</a>
        <a routerLink="/productos">Productos</a>
        <a routerLink="/ventas">Ventas</a>
      </div>
    </nav>

    <!-- BREADCRUMB (CORREGIDO) -->
    <div class="breadcrumb">
      <span>Inicio</span>
    </div>

    <!-- CONTENIDO -->
    <div class="container">
      <router-outlet></router-outlet>
    </div>
  `,
  styleUrls: ['./app.css']
})
export class AppComponent {}
