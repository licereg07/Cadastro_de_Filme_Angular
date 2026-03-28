import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { HomeComponent } from './home-component/home-component';
import { FilmeComponent } from './filme-component/filme-component';
import { SerieComponent } from './serie-component/serie-component';

const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'filme', component: FilmeComponent },
  { path: 'serie', component: SerieComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
