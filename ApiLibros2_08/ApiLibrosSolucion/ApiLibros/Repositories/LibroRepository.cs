using ApiLibros.Data;
using ApiLibros.Dtos;
using ApiLibros.Entities;
using Microsoft.EntityFrameworkCore;

namespace ApiLibros.Repositories
{
    public class LibroRepository : ILibroRepository
    {
        private readonly AppDbContext _context;
        public LibroRepository(AppDbContext context)
        {
            _context = context;
        }

        public async Task<(IEnumerable<LibroDto> Libros, int TotalRegistros)> GetLibrosPaginadosAsync(int pageNumber, int pageSize, string? genero = null, string? autor = null)
        {
            var query = _context.Libros.AsNoTracking();
            if (!string.IsNullOrEmpty(genero))
                query = query.Where(l => l.Genero == genero);
            if (!string.IsNullOrEmpty(autor))
                query = query.Where(l => l.Autor == autor);
            var totalRegistros = await query.CountAsync();
            var libros = await query
                .OrderBy(l => l.Id)
                .Skip((pageNumber - 1) * pageSize)
                .Take(pageSize)
                .Select(l => new LibroDto
                {
                    Id = l.Id,
                    Titulo = l.Titulo,
                    Autor = l.Autor,
                    AñoPublicacion = l.AñoPublicacion,
                    Genero = l.Genero,
                    Descripcion = l.Descripcion,
                    Idioma = l.Idioma.ToString()
                })
                .ToListAsync();
            return (libros, totalRegistros);
        }

        public async Task<LibroDto?> GetLibroByIdAsync(int id)
        {
            return await _context.Libros
                .AsNoTracking()
                .Where(l => l.Id == id)
                .Select(l => new LibroDto
                {
                    Id = l.Id,
                    Titulo = l.Titulo,
                    Autor = l.Autor,
                    AñoPublicacion = l.AñoPublicacion,
                    Genero = l.Genero,
                    Descripcion = l.Descripcion,
                    Idioma = l.Idioma.ToString()
                })
                .FirstOrDefaultAsync();
        }
    }
}