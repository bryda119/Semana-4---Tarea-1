# Biblioteca Universitaria — Semana 4

Sistema académico con **scaffolding** (ASP.NET Core Web API + Entity Framework), frontend **Angular** y base de datos relacional **MySQL**.

## Tema

Gestión de biblioteca universitaria: categorías, autores, libros, estudiantes y préstamos.

## Requisitos del enunciado

| Requisito | Cumplimiento |
|-----------|--------------|
| Scaffolding | 5 controladores API CRUD generados con `dotnet aspnet-codegenerator` (ver [evidencias](#evidencia-del-scaffolding)) |
| Máx. 5 entidades | 5 tablas |
| 5 atributos por entidad | Sí, 5 en cada una (ver modelo) |
| Entidades relacionadas | 4 claves foráneas 1-N, ninguna entidad suelta |
| BD relacional | MySQL |
| Backend .NET + Angular | Web API (.NET 8) + Angular 19 |

> Nota: se usa **ASP.NET Core (.NET 8)**, el stack web actual de .NET. El patrón de scaffolding es el mismo que en clase con Entity Framework.

## Modelo de datos (5 entidades × 5 atributos)

```
Categoria (Id, Nombre, Descripcion, Estado, FechaRegistro)
    │
    └─1───N─► Libro (Id, Titulo, Isbn, IdCategoria, IdAutor) ◄─N───1─┐
                   │                                                   │
                   │                                                   │
Estudiante         │                                              Autor
(Id, Nombre,       │                                         (Id, Nombre,
 Apellido,         │                                          Apellido,
 Matricula,        │                                          Pais,
 Email)            │                                          Email)
    │              │
    └─1───N─► Prestamo (Id, FechaPrestamo, FechaDevolucion, IdLibro, IdEstudiante)
```

## Estructura del proyecto

```
Semana4 tarea1/
├── database/biblioteca_db.sql
├── backend/
│   ├── BibliotecaUniversitaria.sln
│   ├── comandos-scaffolding.md
│   └── BibliotecaApi/
├── evidencias/
│   ├── scaffolding.jpg            # captura de la ejecución del scaffolding
│   ├── scaffolding.log            # salida completa de los comandos
│   ├── scaffolding.html           # la misma salida, para abrir en el navegador
│   └── controladores-generados/   # controladores tal como los generó la herramienta
└── frontend/biblioteca-app/
```

## 1. Base de datos MySQL

1. Instala MySQL (XAMPP, MySQL Installer o Docker Desktop encendido).
2. Crea la base con el script:

```bash
mysql -u root -p < database/biblioteca_db.sql
```

O importa `database/biblioteca_db.sql` desde MySQL Workbench / phpMyAdmin.

3. Ajusta la cadena de conexión en:

`backend/BibliotecaApi/appsettings.json`

```json
"DefaultConnection": "Server=localhost;Port=3306;Database=biblioteca_db;User=root;Password=TU_PASSWORD;"
```

Si la base ya existe vacía, al iniciar el API `EnsureCreated()` puede crear tablas y datos semilla.

## 2. Backend (API)

```bash
cd backend/BibliotecaApi
dotnet restore
dotnet run --launch-profile http
```

- API: http://localhost:5003  
- Swagger: http://localhost:5003/swagger  

Endpoints: `/api/Categorias`, `/api/Autores`, `/api/Libros`, `/api/Estudiantes`, `/api/Prestamos`

## 3. Frontend (Angular)

```bash
cd frontend/biblioteca-app
npm install
npm start
```

Abre http://localhost:4200

## Scaffolding usado en el backend

Los controladores CRUD se generaron con el scaffolding de ASP.NET
(`dotnet aspnet-codegenerator` / Visual Studio → Add → Scaffolded Item → API Controller with actions, using Entity Framework).

### Paquetes necesarios

```bash
dotnet add package Pomelo.EntityFrameworkCore.MySql --version 8.0.2
dotnet add package Microsoft.EntityFrameworkCore.Design --version 8.0.11
dotnet add package Microsoft.EntityFrameworkCore.Tools --version 8.0.11
dotnet add package Microsoft.EntityFrameworkCore.SqlServer --version 8.0.11
dotnet add package Microsoft.VisualStudio.Web.CodeGeneration.Design --version 8.0.7
dotnet tool install -g dotnet-aspnet-codegenerator --version 8.0.7
```

> `Microsoft.EntityFrameworkCore.SqlServer` no se usa en ejecución (la base es MySQL), pero
> `dotnet-aspnet-codegenerator` 8 lo exige para poder generar los controladores. Sin él
> muestra: *"To scaffold, install the following Entity Framework core packages and try again:
> Microsoft.EntityFrameworkCore.SqlServer"*.

### Comandos de scaffolding (ejemplo de clase)

Desde la carpeta `backend/BibliotecaApi`:

```bash
dotnet aspnet-codegenerator controller -name CategoriasController -async -api -m Categoria -dc BibliotecaContext -outDir Controllers
dotnet aspnet-codegenerator controller -name AutoresController -async -api -m Autor -dc BibliotecaContext -outDir Controllers
dotnet aspnet-codegenerator controller -name LibrosController -async -api -m Libro -dc BibliotecaContext -outDir Controllers
dotnet aspnet-codegenerator controller -name EstudiantesController -async -api -m Estudiante -dc BibliotecaContext -outDir Controllers
dotnet aspnet-codegenerator controller -name PrestamosController -async -api -m Prestamo -dc BibliotecaContext -outDir Controllers
```

Equivale en Visual Studio a: **clic derecho en Controllers → Add → New Scaffolded Item → API Controller with actions, using Entity Framework**.

### Migraciones EF Core

```bash
dotnet ef migrations add Inicial
dotnet ef database update
```

Alternativa: ejecutar el script SQL en `database/biblioteca_db.sql`.

## Evidencia del scaffolding

Los 5 comandos anteriores se ejecutaron con `dotnet-aspnet-codegenerator` 8.0.7 y cada uno
terminó con `Added Controller`, usando el proveedor `Pomelo.EntityFrameworkCore.MySql`.

![Ejecución del scaffolding](evidencias/scaffolding.jpg)

- Salida completa: [`evidencias/scaffolding.log`](evidencias/scaffolding.log)
- Controladores tal como los generó la herramienta: [`evidencias/controladores-generados/`](evidencias/controladores-generados/)

Los controladores de `backend/BibliotecaApi/Controllers/` parten de ese código generado.
Los únicos cambios son de formato (namespace de archivo, `nameof(...)`, sin comentarios)
y, en **Libros** y **Prestamos**, `.Include(...)` en los GET para devolver la categoría,
el autor, el libro y el estudiante relacionados.
