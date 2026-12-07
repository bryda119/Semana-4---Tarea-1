using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace BibliotecaApi.Models;

[Table("Prestamos")]
public class Prestamo
{
    [Key]
    public int Id { get; set; }

    [Required]
    public DateTime FechaPrestamo { get; set; } = DateTime.Now;

    public DateTime? FechaDevolucion { get; set; }

    [Required]
    public int IdLibro { get; set; }

    [Required]
    public int IdEstudiante { get; set; }

    [ForeignKey(nameof(IdLibro))]
    public Libro? Libro { get; set; }

    [ForeignKey(nameof(IdEstudiante))]
    public Estudiante? Estudiante { get; set; }
}
