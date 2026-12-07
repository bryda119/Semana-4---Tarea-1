-- ============================================================
-- Sistema: Biblioteca Universitaria
-- Motor: MySQL 8
-- 5 entidades relacionadas, 5 atributos c/u
-- ============================================================

CREATE DATABASE IF NOT EXISTS biblioteca_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE biblioteca_db;

-- 1. Categorias (1) ----< Libros (N)
CREATE TABLE Categorias (
  Id INT AUTO_INCREMENT PRIMARY KEY,
  Nombre VARCHAR(100) NOT NULL,
  Descripcion VARCHAR(255) NOT NULL,
  Estado TINYINT(1) NOT NULL DEFAULT 1,
  FechaRegistro DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- 2. Autores (1) ----< Libros (N)
CREATE TABLE Autores (
  Id INT AUTO_INCREMENT PRIMARY KEY,
  Nombre VARCHAR(100) NOT NULL,
  Apellido VARCHAR(100) NOT NULL,
  Pais VARCHAR(80) NOT NULL,
  Email VARCHAR(150) NOT NULL
);

-- 3. Libros (N) >---- Categorias / Autores
--    Libros (1) ----< Prestamos (N)
CREATE TABLE Libros (
  Id INT AUTO_INCREMENT PRIMARY KEY,
  Titulo VARCHAR(200) NOT NULL,
  Isbn VARCHAR(20) NOT NULL,
  IdCategoria INT NOT NULL,
  IdAutor INT NOT NULL,
  CONSTRAINT FK_Libros_Categorias FOREIGN KEY (IdCategoria) REFERENCES Categorias(Id),
  CONSTRAINT FK_Libros_Autores FOREIGN KEY (IdAutor) REFERENCES Autores(Id)
);

-- 4. Estudiantes (1) ----< Prestamos (N)
CREATE TABLE Estudiantes (
  Id INT AUTO_INCREMENT PRIMARY KEY,
  Nombre VARCHAR(100) NOT NULL,
  Apellido VARCHAR(100) NOT NULL,
  Matricula VARCHAR(30) NOT NULL UNIQUE,
  Email VARCHAR(150) NOT NULL
);

-- 5. Prestamos (relaciona Libro + Estudiante)
CREATE TABLE Prestamos (
  Id INT AUTO_INCREMENT PRIMARY KEY,
  FechaPrestamo DATETIME NOT NULL,
  FechaDevolucion DATETIME NULL,
  IdLibro INT NOT NULL,
  IdEstudiante INT NOT NULL,
  CONSTRAINT FK_Prestamos_Libros FOREIGN KEY (IdLibro) REFERENCES Libros(Id),
  CONSTRAINT FK_Prestamos_Estudiantes FOREIGN KEY (IdEstudiante) REFERENCES Estudiantes(Id)
);

-- Datos de ejemplo
INSERT INTO Categorias (Nombre, Descripcion, Estado, FechaRegistro) VALUES
('Ficción', 'Novelas y relatos de ficción', 1, NOW()),
('Ciencia', 'Libros científicos y divulgación', 1, NOW()),
('Historia', 'Textos históricos y biografías', 1, NOW());

INSERT INTO Autores (Nombre, Apellido, Pais, Email) VALUES
('Gabriel', 'García Márquez', 'Colombia', 'gabriel.gm@example.com'),
('Marie', 'Curie', 'Polonia', 'marie.curie@example.com'),
('Yuval', 'Harari', 'Israel', 'yuval.harari@example.com');

INSERT INTO Libros (Titulo, Isbn, IdCategoria, IdAutor) VALUES
('Cien años de soledad', '9780307474728', 1, 1),
('La radiactividad', '9788420674438', 2, 2),
('Sapiens', '9788499926223', 3, 3);

INSERT INTO Estudiantes (Nombre, Apellido, Matricula, Email) VALUES
('Ana', 'Pérez', '2024001', 'ana.perez@universidad.edu'),
('Luis', 'Gómez', '2024002', 'luis.gomez@universidad.edu'),
('María', 'López', '2024003', 'maria.lopez@universidad.edu');

INSERT INTO Prestamos (FechaPrestamo, FechaDevolucion, IdLibro, IdEstudiante) VALUES
(NOW(), NULL, 1, 1),
(DATE_SUB(NOW(), INTERVAL 10 DAY), NOW(), 2, 2),
(DATE_SUB(NOW(), INTERVAL 3 DAY), NULL, 3, 3);
