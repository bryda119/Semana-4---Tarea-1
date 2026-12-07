import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Autor, Categoria, Estudiante, Libro, Prestamo } from '../models/entidades';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private readonly baseUrl = 'http://localhost:5003/api';

  constructor(private http: HttpClient) {}

  // Categorias
  getCategorias(): Observable<Categoria[]> {
    return this.http.get<Categoria[]>(`${this.baseUrl}/Categorias`);
  }
  getCategoria(id: number): Observable<Categoria> {
    return this.http.get<Categoria>(`${this.baseUrl}/Categorias/${id}`);
  }
  createCategoria(data: Omit<Categoria, 'id'>): Observable<Categoria> {
    return this.http.post<Categoria>(`${this.baseUrl}/Categorias`, data);
  }
  updateCategoria(id: number, data: Categoria): Observable<void> {
    return this.http.put<void>(`${this.baseUrl}/Categorias/${id}`, data);
  }
  deleteCategoria(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/Categorias/${id}`);
  }

  // Autores
  getAutores(): Observable<Autor[]> {
    return this.http.get<Autor[]>(`${this.baseUrl}/Autores`);
  }
  createAutor(data: Omit<Autor, 'id'>): Observable<Autor> {
    return this.http.post<Autor>(`${this.baseUrl}/Autores`, data);
  }
  updateAutor(id: number, data: Autor): Observable<void> {
    return this.http.put<void>(`${this.baseUrl}/Autores/${id}`, data);
  }
  deleteAutor(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/Autores/${id}`);
  }

  // Libros
  getLibros(): Observable<Libro[]> {
    return this.http.get<Libro[]>(`${this.baseUrl}/Libros`);
  }
  createLibro(data: Omit<Libro, 'id' | 'categoria' | 'autor'>): Observable<Libro> {
    return this.http.post<Libro>(`${this.baseUrl}/Libros`, data);
  }
  updateLibro(id: number, data: Libro): Observable<void> {
    return this.http.put<void>(`${this.baseUrl}/Libros/${id}`, data);
  }
  deleteLibro(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/Libros/${id}`);
  }

  // Estudiantes
  getEstudiantes(): Observable<Estudiante[]> {
    return this.http.get<Estudiante[]>(`${this.baseUrl}/Estudiantes`);
  }
  createEstudiante(data: Omit<Estudiante, 'id'>): Observable<Estudiante> {
    return this.http.post<Estudiante>(`${this.baseUrl}/Estudiantes`, data);
  }
  updateEstudiante(id: number, data: Estudiante): Observable<void> {
    return this.http.put<void>(`${this.baseUrl}/Estudiantes/${id}`, data);
  }
  deleteEstudiante(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/Estudiantes/${id}`);
  }

  // Prestamos
  getPrestamos(): Observable<Prestamo[]> {
    return this.http.get<Prestamo[]>(`${this.baseUrl}/Prestamos`);
  }
  createPrestamo(data: Omit<Prestamo, 'id' | 'libro' | 'estudiante'>): Observable<Prestamo> {
    return this.http.post<Prestamo>(`${this.baseUrl}/Prestamos`, data);
  }
  updatePrestamo(id: number, data: Prestamo): Observable<void> {
    return this.http.put<void>(`${this.baseUrl}/Prestamos/${id}`, data);
  }
  deletePrestamo(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/Prestamos/${id}`);
  }
}
