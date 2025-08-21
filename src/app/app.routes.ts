import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: '/produtos', pathMatch: 'full' },
  { 
    path: 'produtos', 
    loadComponent: () => import('./components/lista-produtos/lista-produtos.component').then(m => m.ListaProdutosComponent)
  },
  { 
    path: 'cadastro', 
    loadComponent: () => import('./components/cadastro-produto/cadastro-produto.component').then(m => m.CadastroProdutoComponent)
  },
  { 
    path: 'simulacao', 
    loadComponent: () => import('./components/simulacao/simulacao.component').then(m => m.SimulacaoComponent)
  }
];