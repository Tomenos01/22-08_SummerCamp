import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { LibroService } from '../services/libro.service';
import { Libro } from '../models/libro.model';

@Component({
  selector: 'app-libro-detail',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div *ngIf="loading" class="text-center my-4">
      <div class="spinner-border text-primary" role="status">
        <span class="visually-hidden">Cargando...</span>
      </div>
    </div>
    <div *ngIf="libro" class="card mx-auto my-4" style="max-width: 600px;">
      <div class="card-header bg-primary text-white fw-bold">Detalle del Libro</div>
      <div class="card-body">
        <h4 class="card-title mb-3">{{ libro.titulo }}</h4>
        <p><strong>ID:</strong> {{ libro.id }}</p>
        <p><strong>Autor:</strong> {{ libro.autor }}</p>
        <p><strong>Género:</strong> {{ libro.genero }}</p>
        <p><strong>Idioma:</strong> {{ libro.idioma || 'No especificado' }}</p>
        <p><strong>Año de publicación:</strong> {{ libro.anioPublicacion }}</p>
        <p><strong>Descripción:</strong></p>
        <p>{{ libro.descripcion }}</p>
        <a class="btn btn-outline-primary mt-3 w-100" href="/">Volver al listado</a>
      </div>
    </div>
    <div *ngIf="!loading && !libro" class="alert alert-danger text-center my-4">
      Libro no encontrado.
    </div>
  `
})
export class LibroDetailComponent implements OnInit {
  libro: Libro | null = null;
  loading = true;

  constructor(private route: ActivatedRoute, private libroService: LibroService) {}

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (id) {
      this.libroService.getLibros({ id }).subscribe({
        next: (res) => {
          this.libro = res.data[0] || null;
          this.loading = false;
        },
        error: () => {
          this.libro = null;
          this.loading = false;
        }
      });
    } else {
      this.loading = false;
    }
  }
}
