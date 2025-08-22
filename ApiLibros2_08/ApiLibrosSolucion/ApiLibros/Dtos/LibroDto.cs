namespace ApiLibros.Dtos
{
    public class LibroDto
    {
        public int Id { get; set; }
        public string Titulo { get; set; } = string.Empty;
        public string Autor { get; set; } = string.Empty;
        public int AñoPublicacion { get; set; }
        public string Genero { get; set; } = string.Empty;
        public string Descripcion { get; set; } = string.Empty;
        public string Idioma { get; set; } = string.Empty;
    }
}