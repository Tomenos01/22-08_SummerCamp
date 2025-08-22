using ApiLibros.Dtos;
using ApiLibros.Services;
using Microsoft.AspNetCore.Mvc;

namespace ApiLibros.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class LibroController : ControllerBase
    {
        private readonly ILibroService _libroService;
        public LibroController(ILibroService libroService)
        {
            _libroService = libroService;
        }

        [HttpGet]
        public async Task<IActionResult> GetLibros([FromQuery] int pageNumber = 1, [FromQuery] int pageSize = 10, [FromQuery] string? genero = null, [FromQuery] string? autor = null)
        {
            var (libros, totalRegistros) = await _libroService.GetLibrosPaginadosAsync(pageNumber, pageSize, genero, autor);
            return Ok(new { libros, totalRegistros });
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<LibroDto>> GetLibroById(int id)
        {
            var libro = await _libroService.GetLibroByIdAsync(id);
            if (libro == null)
                return NotFound();
            return Ok(libro);
        }
    }
}