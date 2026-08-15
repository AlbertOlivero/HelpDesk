namespace HelpDeskAPI.Models
{
    public class Ticket
    {
        public int Id { get; set; }

        public string Titulo { get; set; } = string.Empty;

        public string Descripcion { get; set; } = string.Empty;

        public string Categoria { get; set; } = string.Empty;

        public string Prioridad { get; set; } = string.Empty;

        public string Estado { get; set; } = "Abierto";

        // Usuario que crea el ticket
        public int UsuarioId { get; set; }

        public Usuario? Usuario { get; set; }

        // Técnico asignado
        public int? TecnicoId { get; set; }

        public Usuario? Tecnico { get; set; }

        public ICollection<Comentario>? Comentarios { get; set; }
    }
}