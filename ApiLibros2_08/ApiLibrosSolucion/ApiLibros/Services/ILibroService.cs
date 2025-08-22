using ApiLibros.Dtos;

namespace ApiLibros.Services
{
    public interface ILibroService
    {
        Task<(IEnumerable<LibroDto> Libros, int TotalRegistros)> GetLibrosPaginadosAsync(int pageNumber, int pageSize, string? genero = null, string? autor = null);
        Task<LibroDto?> GetLibroByIdAsync(int id);
    }
}