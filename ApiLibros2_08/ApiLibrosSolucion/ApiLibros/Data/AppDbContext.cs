using Microsoft.EntityFrameworkCore;
using ApiLibros.Entities;

namespace ApiLibros.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

        public DbSet<Libro> Libros { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);
            modelBuilder.Entity<Libro>()
                .Property(l => l.Idioma)
                .HasConversion<string>()
                .IsRequired();
        }
    }
}