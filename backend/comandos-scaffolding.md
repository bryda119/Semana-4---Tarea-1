# Scaffolding usado en el backend

Los controladores CRUD se generaron por el scaffolding de ASP.NET
(`dotnet aspnet-codegenerator` / Visual Studio → Add → Scaffolded Item → API Controller with actions, using Entity Framework).

## Paquetes necesarios

```bash
dotnet add package Pomelo.EntityFrameworkCore.MySql --version 8.0.2
dotnet add package Microsoft.EntityFrameworkCore.Design --version 8.0.11
dotnet add package Microsoft.EntityFrameworkCore.Tools --version 8.0.11
dotnet add package Microsoft.EntityFrameworkCore.SqlServer --version 8.0.11
dotnet add package Microsoft.VisualStudio.Web.CodeGeneration.Design --version 8.0.7
dotnet tool install -g dotnet-aspnet-codegenerator --version 8.0.7
```

> `Microsoft.EntityFrameworkCore.SqlServer` no se usa en ejecución, pero `dotnet-aspnet-codegenerator` 8 lo exige para generar los controladores.

## Comandos de scaffolding (ejemplo de clase)

Desde la carpeta `BibliotecaApi`:

```bash
dotnet aspnet-codegenerator controller -name CategoriasController -async -api -m Categoria -dc BibliotecaContext -outDir Controllers
dotnet aspnet-codegenerator controller -name AutoresController -async -api -m Autor -dc BibliotecaContext -outDir Controllers
dotnet aspnet-codegenerator controller -name LibrosController -async -api -m Libro -dc BibliotecaContext -outDir Controllers
dotnet aspnet-codegenerator controller -name EstudiantesController -async -api -m Estudiante -dc BibliotecaContext -outDir Controllers
dotnet aspnet-codegenerator controller -name PrestamosController -async -api -m Prestamo -dc BibliotecaContext -outDir Controllers
```

## Migraciones EF Core

```bash
dotnet ef migrations add Inicial
dotnet ef database update
```

Alternativa: ejecutar el script SQL en `database/biblioteca_db.sql`.

Evidencia de la ejecución: `evidencias/scaffolding.jpg` y `evidencias/scaffolding.log`.
