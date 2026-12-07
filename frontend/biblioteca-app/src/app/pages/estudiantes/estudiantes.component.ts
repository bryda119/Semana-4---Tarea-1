import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';
import { Estudiante } from '../../models/entidades';

@Component({
  selector: 'app-estudiantes',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './estudiantes.component.html'
})
export class EstudiantesComponent implements OnInit {
  items: Estudiante[] = [];
  form: Estudiante = this.empty();
  editing = false;
  error = '';

  constructor(private api: ApiService) {}

  ngOnInit(): void { this.load(); }

  empty(): Estudiante {
    return { id: 0, nombre: '', apellido: '', matricula: '', email: '' };
  }

  load(): void {
    this.api.getEstudiantes().subscribe({
      next: (data) => (this.items = data),
      error: () => (this.error = 'No se pudo cargar estudiantes. ¿El API está en ejecución?')
    });
  }

  edit(item: Estudiante): void {
    this.form = { ...item };
    this.editing = true;
  }

  cancel(): void {
    this.form = this.empty();
    this.editing = false;
  }

  save(): void {
    if (this.editing) {
      this.api.updateEstudiante(this.form.id, this.form).subscribe({
        next: () => { this.cancel(); this.load(); },
        error: () => (this.error = 'Error al actualizar')
      });
    } else {
      const { id, ...payload } = this.form;
      this.api.createEstudiante(payload).subscribe({
        next: () => { this.cancel(); this.load(); },
        error: () => (this.error = 'Error al crear')
      });
    }
  }

  remove(id: number): void {
    if (!confirm('¿Eliminar estudiante?')) return;
    this.api.deleteEstudiante(id).subscribe({
      next: () => this.load(),
      error: () => (this.error = 'No se pudo eliminar (puede tener préstamos asociados)')
    });
  }
}
