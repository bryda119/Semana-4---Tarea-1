import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';
import { Estudiante, Libro, Prestamo } from '../../models/entidades';

@Component({
  selector: 'app-prestamos',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './prestamos.component.html'
})
export class PrestamosComponent implements OnInit {
  items: Prestamo[] = [];
  libros: Libro[] = [];
  estudiantes: Estudiante[] = [];
  form: Prestamo = this.empty();
  editing = false;
  error = '';

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.load();
    this.api.getLibros().subscribe((data) => (this.libros = data));
    this.api.getEstudiantes().subscribe((data) => (this.estudiantes = data));
  }

  empty(): Prestamo {
    return {
      id: 0,
      fechaPrestamo: new Date().toISOString().slice(0, 16),
      fechaDevolucion: null,
      idLibro: 0,
      idEstudiante: 0
    };
  }

  load(): void {
    this.api.getPrestamos().subscribe({
      next: (data) => (this.items = data),
      error: () => (this.error = 'No se pudo cargar préstamos. ¿El API está en ejecución?')
    });
  }

  edit(item: Prestamo): void {
    this.form = {
      id: item.id,
      fechaPrestamo: item.fechaPrestamo?.slice(0, 16),
      fechaDevolucion: item.fechaDevolucion ? item.fechaDevolucion.slice(0, 16) : null,
      idLibro: item.idLibro,
      idEstudiante: item.idEstudiante
    };
    this.editing = true;
  }

  cancel(): void {
    this.form = this.empty();
    this.editing = false;
  }

  save(): void {
    const payload: Prestamo = {
      id: this.form.id,
      fechaPrestamo: new Date(this.form.fechaPrestamo).toISOString(),
      fechaDevolucion: this.form.fechaDevolucion
        ? new Date(this.form.fechaDevolucion).toISOString()
        : null,
      idLibro: Number(this.form.idLibro),
      idEstudiante: Number(this.form.idEstudiante)
    };

    if (this.editing) {
      this.api.updatePrestamo(payload.id, payload).subscribe({
        next: () => { this.cancel(); this.load(); },
        error: () => (this.error = 'Error al actualizar')
      });
    } else {
      const { id, libro, estudiante, ...createPayload } = payload;
      this.api.createPrestamo(createPayload).subscribe({
        next: () => { this.cancel(); this.load(); },
        error: () => (this.error = 'Error al crear')
      });
    }
  }

  remove(id: number): void {
    if (!confirm('¿Eliminar préstamo?')) return;
    this.api.deletePrestamo(id).subscribe({
      next: () => this.load(),
      error: () => (this.error = 'No se pudo eliminar')
    });
  }
}
