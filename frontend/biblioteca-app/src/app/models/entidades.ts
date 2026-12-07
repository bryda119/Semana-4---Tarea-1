export interface Categoria {
  id: number;
  nombre: string;
  descripcion: string;
  estado: boolean;
  fechaRegistro: string;
}

export interface Autor {
  id: number;
  nombre: string;
  apellido: string;
  pais: string;
  email: string;
}

export interface Libro {
  id: number;
  titulo: string;
  isbn: string;
  idCategoria: number;
  idAutor: number;
  categoria?: Categoria;
  autor?: Autor;
}

export interface Estudiante {
  id: number;
  nombre: string;
  apellido: string;
  matricula: string;
  email: string;
}

export interface Prestamo {
  id: number;
  fechaPrestamo: string;
  fechaDevolucion?: string | null;
  idLibro: number;
  idEstudiante: number;
  libro?: Libro;
  estudiante?: Estudiante;
}
