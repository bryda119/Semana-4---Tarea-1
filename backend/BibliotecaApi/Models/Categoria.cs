using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.Text.Json.Serialization;

namespace BibliotecaApi.Models;

[Table("Categorias")]
public class Categoria
{
    [Key]
    public int Id { get; set; }

    [Required, StringLength(100)]
    public string Nombre { get; set; } = string.Empty;

    [Required, StringLength(255)]
    public string Descripcion { get; set; } = string.Empty;

    public bool Estado { get; set; } = true;

    public DateTime FechaRegistro { get; set; } = DateTime.Now;

    [JsonIgnore]
    public ICollection<Libro>? Libros { get; set; }
}
