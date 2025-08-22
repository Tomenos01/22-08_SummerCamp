using ApiLibros.Dtos;
using ApiLibros.Repositories;

namespace ApiLibros.Services
{
    public class LibroService : ILibroService
    {
        private readonly ILibroRepository _libroRepository;
        public LibroService(ILibroRepository libroRepository)
        {
            _libroRepository = libroRepository;
        }

        public async Task<(IEnumerable<LibroDto> Libros, int TotalRegistros)> GetLibrosPaginadosAsync(int pageNumber, int pageSize, string? genero = null, string? autor = null)
        {
            return await _libroRepository.GetLibrosPaginadosAsync(pageNumber, pageSize, genero, autor);
        }

        public async Task<LibroDto?> GetLibroByIdAsync(int id)
        {
            return await _libroRepository.GetLibroByIdAsync(id);
        }
    }
}