import { Routes } from '@angular/router';

import { Login } from './pages/login/login';
import { Candidatos } from './pages/candidatos/candidatos';
import { Elecciones } from './pages/elecciones/elecciones';
import { Encuestas } from './pages/encuestas/encuestas';
import { Votaciones } from './pages/votaciones/votaciones';
import { Votantes } from './pages/votantes/votantes';
import { Votar } from './pages/votar/votar';
import { Resultados } from './pages/resultados/resultados';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: Login },
  { path: 'candidatos', component: Candidatos },
  { path: 'elecciones', component: Elecciones },
  { path: 'encuestas', component: Encuestas },
  { path: 'votaciones', component: Votaciones },
  { path: 'votantes', component: Votantes },
  { path: 'votar', component: Votar },
  { path: 'resultados', component: Resultados },
  { path: '**', redirectTo: 'login' }
];