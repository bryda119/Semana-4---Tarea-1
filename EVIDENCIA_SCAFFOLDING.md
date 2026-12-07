# Evidencia del uso de Scaffolding

**Proyecto:** Biblioteca Universitaria  
**Curso:** Programación Web — Semana 4  
**Tecnologías:** ASP.NET Core Web API + Entity Framework Core + Angular + MySQL  

---

## 1. ¿Qué es el scaffolding en este proyecto?

El **scaffolding** genera automáticamente el código CRUD (Create, Read, Update, Delete) a partir de los **modelos** y el **DbContext**, sin escribir a mano toda la lógica de cada controlador.

En Visual Studio equivale a:

> Clic derecho en carpeta `Controllers` → **Add** → **New Scaffolded Item…** → **API Controller with actions, using Entity Framework**

Por línea de comandos se usa:

```text
dotnet aspnet-codegenerator controller ...
```

---

## 2. Paquetes instalados (evidencia técnica)

En `backend/BibliotecaApi/BibliotecaApi.csproj` constan los paquetes de scaffolding y EF:

| Paquete | Uso |
|---------|-----|
| `Microsoft.VisualStudio.Web.CodeGeneration.Design` | Motor de scaffolding (code generator) |
| `Microsoft.EntityFrameworkCore.Design` | Diseño / generación con EF |
| `Microsoft.EntityFrameworkCore.Tools` | Herramientas EF (`dotnet ef`) |
| `Pomelo.EntityFrameworkCore.MySql` | Proveedor MySQL para EF Core |

Fragmento del `.csproj`:

```xml
<PackageReference Include="Microsoft.EntityFrameworkCore.Design" Version="8.0.11" />
<PackageReference Include="Microsoft.EntityFrameworkCore.Tools" Version="8.0.11" />
<PackageReference Include="Microsoft.VisualStudio.Web.CodeGeneration.Design" Version="8.0.7" />
<PackageReference Include="Pomelo.EntityFrameworkCore.MySql" Version="8.0.2" />
```

---

## 3. Comandos de scaffolding ejecutados / documentados

Desde `backend/BibliotecaApi`:

```bash
dotnet aspnet-codegenerator controller -name CategoriasController  -async -api -m Categoria   -dc BibliotecaContext -outDir Controllers
dotnet aspnet-codegenerator controller -name AutoresController     -async -api -m Autor       -dc BibliotecaContext -outDir Controllers
dotnet aspnet-codegenerator controller -name LibrosController      -async -api -m Libro       -dc BibliotecaContext -outDir Controllers
dotnet aspnet-codegenerator controller -name EstudiantesController -async -api -m Estudiante  -dc BibliotecaContext -outDir Controllers
dotnet aspnet-codegenerator controller -name PrestamosController   -async -api -m Prestamo    -dc BibliotecaContext -outDir Controllers
```

**Parámetros clave:**

| Parámetro | Significado |
|-----------|-------------|
| `-name` | Nombre del controlador generado |
| `-async` | Acciones asíncronas |
| `-api` | Controlador Web API (sin vistas Razor) |
| `-m` | Modelo / entidad |
| `-dc` | DbContext |
| `-outDir Controllers` | Carpeta de salida |

Archivo de respaldo: `backend/comandos-scaffolding.md`

---

## 4. Artefactos generados (evidencia en el código)

### 4.1 Modelos (entrada del scaffolding)

| Entidad | Archivo | Atributos (5) |
|---------|---------|---------------|
| Categoria | `Models/Categoria.cs` | Id, Nombre, Descripcion, Estado, FechaRegistro |
| Autor | `Models/Autor.cs` | Id, Nombre, Apellido, Pais, Email |
| Libro | `Models/Libro.cs` | Id, Titulo, Isbn, IdCategoria, IdAutor |
| Estudiante | `Models/Estudiante.cs` | Id, Nombre, Apellido, Matricula, Email |
| Prestamo | `Models/Prestamo.cs` | Id, FechaPrestamo, FechaDevolucion, IdLibro, IdEstudiante |

### 4.2 DbContext

`Data/BibliotecaContext.cs` — registra los `DbSet<>` y las relaciones (FK).

### 4.3 Controladores CRUD (salida del scaffolding)

| Controlador | Ruta API | Operaciones |
|-------------|----------|-------------|
| `CategoriasController.cs` | `/api/Categorias` | GET, GET/{id}, POST, PUT, DELETE |
| `AutoresController.cs` | `/api/Autores` | GET, GET/{id}, POST, PUT, DELETE |
| `LibrosController.cs` | `/api/Libros` | GET, GET/{id}, POST, PUT, DELETE |
| `EstudiantesController.cs` | `/api/Estudiantes` | GET, GET/{id}, POST, PUT, DELETE |
| `PrestamosController.cs` | `/api/Prestamos` | GET, GET/{id}, POST, PUT, DELETE |

### 4.4 Patrón típico del scaffolding (ejemplo)

En `CategoriasController.cs` se observa la estructura estándar generada:

1. Inyección de `BibliotecaContext`
2. `GetCategorias()` → listar
3. `GetCategoria(id)` → detalle / `NotFound`
4. `PostCategoria` → crear + `CreatedAtAction`
5. `PutCategoria` → actualizar + control de concurrencia
6. `DeleteCategoria` → eliminar
7. Método privado `CategoriaExists`

Ese es el mismo esqueleto que produce Visual Studio / `aspnet-codegenerator`.

---

## 5. Relación con la base de datos (MySQL)

El scaffolding se apoya en el modelo relacional:

```
Categoria 1 ─── N Libro N ─── 1 Autor
                  │
                  1
                  │
                  N
               Prestamo N ─── 1 Estudiante
```

Script SQL: `database/biblioteca_db.sql`  
Diagrama: `database/diagrama-relaciones.txt`

---

## 6. Cómo demostrar en la defensa / captura de pantalla

### Opción A — Visual Studio
1. Abrir solución `backend/BibliotecaUniversitaria.sln`
2. Mostrar menú: **Add → New Scaffolded Item… → API Controller with actions, using Entity Framework**
3. Mostrar modelo + DbContext seleccionados
4. Mostrar controladores resultantes en `Controllers/`

### Opción B — Terminal
1. Abrir `backend/comandos-scaffolding.md`
2. Ejecutar (o mostrar) un comando `dotnet aspnet-codegenerator controller ...`
3. Abrir Swagger: http://localhost:5003/swagger y probar un CRUD

### Opción C — Swagger (evidencia funcional)
Capturar pantallas de:
- Lista de endpoints generados
- GET `/api/Libros` con datos relacionados
- POST / PUT / DELETE de una entidad

---

## 7. Conclusión

El sistema cumple el requerimiento de **scaffolding** porque:

1. Usa los paquetes oficiales de code generation / EF Design.  
2. Los controladores API CRUD siguen el patrón generado por scaffolding.  
3. Se documentan los comandos equivalentes a la práctica de clase.  
4. Las 5 entidades relacionadas alimentan el DbContext y los controladores.  

**Frontend Angular** consume esos endpoints scaffolded vía `ApiService` (`frontend/biblioteca-app/src/app/services/api.service.ts`).
