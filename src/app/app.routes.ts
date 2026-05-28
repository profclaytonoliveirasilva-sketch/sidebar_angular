import { Routes } from '@angular/router';
import { Inicio } from './pages/inicio/inicio';
import { Cliente } from './pages/cliente/cliente';
import { Produto } from './pages/produto/produto';



export const routes: Routes = [
  {
    path: '',
    component: Inicio
  },
  {
    path: 'cliente',
    component: Cliente
  },
  {
    path: 'produto',
    component: Produto
  }
];
