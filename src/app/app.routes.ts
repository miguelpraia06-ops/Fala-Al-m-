import { Routes } from '@angular/router';

import { PageNotFoundComponent } from './error-routing/not-found/not-found.component';
import { UncaughtErrorComponent } from './error-routing/error/uncaught-error.component';
import { CadastroDeContaComponent } from './cadastro-de-conta/cadastro-de-conta.component';
import { SugestesEAmigosComponent } from './sugestes-e-amigos/sugestes-e-amigos.component';
import { VideochamadaTraduzidaComponent } from './videochamada-traduzida/videochamada-traduzida.component';
import { HistricoDeRegistrosComponent } from './histrico-de-registros/histrico-de-registros.component';

export const routes: Routes = [
  { path: '', redirectTo: 'cadastro-de-conta', pathMatch: 'full' },
  { path: 'error', component: UncaughtErrorComponent },
  { path: 'cadastro-de-conta', component: CadastroDeContaComponent, data: { text: 'Cadastro-De-Conta' } },
  { path: 'sugestes-e-amigos', component: SugestesEAmigosComponent, data: { text: 'Sugestes-Eamigos' } },
  { path: 'videochamada-traduzida', component: VideochamadaTraduzidaComponent, data: { text: 'Videochamada-Traduzida' } },
  { path: 'histrico-de-registros', component: HistricoDeRegistrosComponent, data: { text: 'Histrico-De-Registros' } },
  { path: '**', component: PageNotFoundComponent } // must always be last
];
