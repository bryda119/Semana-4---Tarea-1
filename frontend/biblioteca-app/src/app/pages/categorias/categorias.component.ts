import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';
import { Categoria } from '../../models/entidades';

@Component({
  selector: 'app-categorias',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './categorias.component.html'
})
export class CategoriasComponent implements OnInit {
  items: Categoria[] = [];
  form: Categoria = this.empty();
  editing = false;
  error = '';

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.load();
  }

  empty(): Categoria {
    return { id: 0, nombre: '', descripcion: '', estado: true, fechaRegistro: new Date().toISOString() };
  }

  load(): void {
    this.api.getCategorias().subscribe({
      next: (data) => (this.items = data),
      error: () => (this.error = 'No se pudo cargar categorías. ¿El API está en ejecución?')
    });
  }

  edit(item: Categoria): void {
    this.form = { ...item };
    this.editing = true;
  }

  cancel(): void {
    this.form = this.empty();
    this.editing = false;
  }

  save(): void {
    if (this.editing) {
      this.api.updateCategoria(this.form.id, this.form).subscribe({
        next: () => { this.cancel(); this.load(); },
        error: () => (this.error = 'Error al actualizar')
      });
    } else {
      const { id, ...payload } = this.form;
      this.api.createCategoria(payload).subscribe({
        next: () => { this.cancel(); this.load(); },
        error: () => (this.error = 'Error al crear')
      });
    }
  }

  remove(id: number): void {
    if (!confirm('¿Eliminar categoría?')) return;
    this.api.deleteCategoria(id).subscribe({
      next: () => this.load(),
      error: () => (this.error = 'No se pudo eliminar (puede tener libros asociados)')
    });
  }
}
