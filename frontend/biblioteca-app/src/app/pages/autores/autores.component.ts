import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';
import { Autor } from '../../models/entidades';

@Component({
  selector: 'app-autores',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './autores.component.html'
})
export class AutoresComponent implements OnInit {
  items: Autor[] = [];
  form: Autor = this.empty();
  editing = false;
  error = '';

  constructor(private api: ApiService) {}

  ngOnInit(): void { this.load(); }

  empty(): Autor {
    return { id: 0, nombre: '', apellido: '', pais: '', email: '' };
  }

  load(): void {
    this.api.getAutores().subscribe({
      next: (data) => (this.items = data),
      error: () => (this.error = 'No se pudo cargar autores. ¿El API está en ejecución?')
    });
  }

  edit(item: Autor): void {
    this.form = { ...item };
    this.editing = true;
  }

  cancel(): void {
    this.form = this.empty();
    this.editing = false;
  }

  save(): void {
    if (this.editing) {
      this.api.updateAutor(this.form.id, this.form).subscribe({
        next: () => { this.cancel(); this.load(); },
        error: () => (this.error = 'Error al actualizar')
      });
    } else {
      const { id, ...payload } = this.form;
      this.api.createAutor(payload).subscribe({
        next: () => { this.cancel(); this.load(); },
        error: () => (this.error = 'Error al crear')
      });
    }
  }

  remove(id: number): void {
    if (!confirm('¿Eliminar autor?')) return;
    this.api.deleteAutor(id).subscribe({
      next: () => this.load(),
      error: () => (this.error = 'No se pudo eliminar (puede tener libros asociados)')
    });
  }
}
