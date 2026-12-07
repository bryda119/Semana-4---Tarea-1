import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';
import { Autor, Categoria, Libro } from '../../models/entidades';

@Component({
  selector: 'app-libros',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './libros.component.html'
})
export class LibrosComponent implements OnInit {
  items: Libro[] = [];
  categorias: Categoria[] = [];
  autores: Autor[] = [];
  form: Libro = this.empty();
  editing = false;
  error = '';

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.load();
    this.api.getCategorias().subscribe((data) => (this.categorias = data));
    this.api.getAutores().subscribe((data) => (this.autores = data));
  }

  empty(): Libro {
    return { id: 0, titulo: '', isbn: '', idCategoria: 0, idAutor: 0 };
  }

  load(): void {
    this.api.getLibros().subscribe({
      next: (data) => (this.items = data),
      error: () => (this.error = 'No se pudo cargar libros. ¿El API está en ejecución?')
    });
  }

  edit(item: Libro): void {
    this.form = {
      id: item.id,
      titulo: item.titulo,
      isbn: item.isbn,
      idCategoria: item.idCategoria,
      idAutor: item.idAutor
    };
    this.editing = true;
  }

  cancel(): void {
    this.form = this.empty();
    this.editing = false;
  }

  save(): void {
    this.form.idCategoria = Number(this.form.idCategoria);
    this.form.idAutor = Number(this.form.idAutor);

    if (this.editing) {
      this.api.updateLibro(this.form.id, this.form).subscribe({
        next: () => { this.cancel(); this.load(); },
        error: () => (this.error = 'Error al actualizar')
      });
    } else {
      const { id, categoria, autor, ...payload } = this.form;
      this.api.createLibro(payload).subscribe({
        next: () => { this.cancel(); this.load(); },
        error: () => (this.error = 'Error al crear')
      });
    }
  }

  remove(id: number): void {
    if (!confirm('¿Eliminar libro?')) return;
    this.api.deleteLibro(id).subscribe({
      next: () => this.load(),
      error: () => (this.error = 'No se pudo eliminar (puede tener préstamos asociados)')
    });
  }
}
