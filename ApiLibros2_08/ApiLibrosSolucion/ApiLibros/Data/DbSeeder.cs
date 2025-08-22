using ApiLibros.Entities;
using Microsoft.EntityFrameworkCore;

namespace ApiLibros.Data
{
    public static class DbSeeder
    {
        public static void Seed(AppDbContext context)
        {
            if (context.Libros.Any())
                return;

            var autores = new[]
            {
                "Gabriel García Márquez",
                "Jane Austen",
                "George Orwell",
                "Haruki Murakami",
                "Isabel Allende"
            };

            var generos = new[]
            {
                "Realismo",
                "Novela",
                "Ciencia ficción",
                "Romance",
                "Fantasía"
            };

            var idiomas = new[]
            {
                Idioma.Español,
                Idioma.Ingles,
                Idioma.Aleman
            };

            var lorem = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed non risus. Suspendisse lectus tortor, dignissim sit amet.";
            var libros = new List<Libro>();
            int año = 1980;
            var random = new Random();

            for (int i = 0; i < 50; i++)
            {
                var autor = autores[random.Next(autores.Length)];      // Autor aleatorio
                var genero = generos[random.Next(generos.Length)];      // Género aleatorio
                var idioma = idiomas[random.Next(idiomas.Length)];      // Idioma aleatorio

                libros.Add(new Libro
                {
                    Titulo = $"Libro de ejemplo {i + 1}",
                    Autor = autor,
                    AñoPublicacion = año + random.Next(0, 25),  // Año también aleatorio dentro de un rango
                    Genero = genero,
                    Descripcion = lorem,
                    Idioma = idioma
                });
            }

            context.Libros.AddRange(libros);
            context.SaveChanges();
        }
    }
}
