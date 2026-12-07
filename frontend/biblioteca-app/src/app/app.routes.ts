import { Routes } from '@angular/router';
import { InicioComponent } from './pages/inicio/inicio.component';
import { CategoriasComponent } from './pages/categorias/categorias.component';
import { AutoresComponent } from './pages/autores/autores.component';
import { LibrosComponent } from './pages/libros/libros.component';
import { EstudiantesComponent } from './pages/estudiantes/estudiantes.component';
import { PrestamosComponent } from './pages/prestamos/prestamos.component';

export const routes: Routes = [
  { path: '', component: InicioComponent },
  { path: 'categorias', component: CategoriasComponent },
  { path: 'autores', component: AutoresComponent },
  { path: 'libros', component: LibrosComponent },
  { path: 'estudiantes', component: EstudiantesComponent },
  { path: 'prestamos', component: PrestamosComponent },
  { path: '**', redirectTo: '' }
];
