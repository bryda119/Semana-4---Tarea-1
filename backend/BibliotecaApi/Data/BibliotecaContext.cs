using BibliotecaApi.Models;
using Microsoft.EntityFrameworkCore;

namespace BibliotecaApi.Data;

public class BibliotecaContext : DbContext
{
    public BibliotecaContext(DbContextOptions<BibliotecaContext> options) : base(options)
    {
    }

    public DbSet<Categoria> Categorias => Set<Categoria>();
    public DbSet<Autor> Autores => Set<Autor>();
    public DbSet<Libro> Libros => Set<Libro>();
    public DbSet<Estudiante> Estudiantes => Set<Estudiante>();
    public DbSet<Prestamo> Prestamos => Set<Prestamo>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        modelBuilder.Entity<Estudiante>()
            .HasIndex(e => e.Matricula)
            .IsUnique();

        modelBuilder.Entity<Libro>()
            .HasOne(l => l.Categoria)
            .WithMany(c => c.Libros)
            .HasForeignKey(l => l.IdCategoria)
            .OnDelete(DeleteBehavior.Restrict);

        modelBuilder.Entity<Libro>()
            .HasOne(l => l.Autor)
            .WithMany(a => a.Libros)
            .HasForeignKey(l => l.IdAutor)
            .OnDelete(DeleteBehavior.Restrict);

        modelBuilder.Entity<Prestamo>()
            .HasOne(p => p.Libro)
            .WithMany(l => l.Prestamos)
            .HasForeignKey(p => p.IdLibro)
            .OnDelete(DeleteBehavior.Restrict);

        modelBuilder.Entity<Prestamo>()
            .HasOne(p => p.Estudiante)
            .WithMany(e => e.Prestamos)
            .HasForeignKey(p => p.IdEstudiante)
            .OnDelete(DeleteBehavior.Restrict);

        // Datos semilla para demostrar scaffolding + relaciones
        modelBuilder.Entity<Categoria>().HasData(
            new Categoria { Id = 1, Nombre = "Ficción", Descripcion = "Novelas y relatos de ficción", Estado = true, FechaRegistro = new DateTime(2024, 1, 1) },
            new Categoria { Id = 2, Nombre = "Ciencia", Descripcion = "Libros científicos y divulgación", Estado = true, FechaRegistro = new DateTime(2024, 1, 1) },
            new Categoria { Id = 3, Nombre = "Historia", Descripcion = "Textos históricos y biografías", Estado = true, FechaRegistro = new DateTime(2024, 1, 1) }
        );

        modelBuilder.Entity<Autor>().HasData(
            new Autor { Id = 1, Nombre = "Gabriel", Apellido = "García Márquez", Pais = "Colombia", Email = "gabriel.gm@example.com" },
            new Autor { Id = 2, Nombre = "Marie", Apellido = "Curie", Pais = "Polonia", Email = "marie.curie@example.com" },
            new Autor { Id = 3, Nombre = "Yuval", Apellido = "Harari", Pais = "Israel", Email = "yuval.harari@example.com" }
        );

        modelBuilder.Entity<Libro>().HasData(
            new Libro { Id = 1, Titulo = "Cien años de soledad", Isbn = "9780307474728", IdCategoria = 1, IdAutor = 1 },
            new Libro { Id = 2, Titulo = "La radiactividad", Isbn = "9788420674438", IdCategoria = 2, IdAutor = 2 },
            new Libro { Id = 3, Titulo = "Sapiens", Isbn = "9788499926223", IdCategoria = 3, IdAutor = 3 }
        );

        modelBuilder.Entity<Estudiante>().HasData(
            new Estudiante { Id = 1, Nombre = "Ana", Apellido = "Pérez", Matricula = "2024001", Email = "ana.perez@universidad.edu" },
            new Estudiante { Id = 2, Nombre = "Luis", Apellido = "Gómez", Matricula = "2024002", Email = "luis.gomez@universidad.edu" },
            new Estudiante { Id = 3, Nombre = "María", Apellido = "López", Matricula = "2024003", Email = "maria.lopez@universidad.edu" }
        );

        modelBuilder.Entity<Prestamo>().HasData(
            new Prestamo { Id = 1, FechaPrestamo = new DateTime(2024, 11, 1), FechaDevolucion = null, IdLibro = 1, IdEstudiante = 1 },
            new Prestamo { Id = 2, FechaPrestamo = new DateTime(2024, 10, 20), FechaDevolucion = new DateTime(2024, 10, 30), IdLibro = 2, IdEstudiante = 2 },
            new Prestamo { Id = 3, FechaPrestamo = new DateTime(2024, 11, 5), FechaDevolucion = null, IdLibro = 3, IdEstudiante = 3 }
        );
    }
}
