import { Component, computed, effect, signal } from '@angular/core';
import { ButtonComponent } from '../shared/button.component';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LibroService, LibroQuery } from '../services/libro.service';
import { Libro } from '../models/libro.model';

@Component({
  selector: 'app-libro-list',
  standalone: true,
  imports: [CommonModule, FormsModule, ButtonComponent, RouterModule],
  templateUrl: './libro-list.component.html',
  styleUrl: './libro-list.component.css'
})
export class LibroListComponent {
  onClearFilter() {
    this.query.set({ page: 1, pageSize: 10, id: undefined, genero: '', autor: '' });
    this.fetchLibros();
  }
  libros = signal<Libro[]>([]);
  total = signal(0);
  loading = signal(false);
  query = signal<LibroQuery>({ page: 1, pageSize: 10, id: undefined, genero: '', autor: '' });
  Math = Math;

  constructor(private libroService: LibroService) {
    this.fetchLibros();
  }

  fetchLibros() {
    this.loading.set(true);
    const q = this.query() || { page: 1, pageSize: 10 };
    this.libroService.getLibros(q).subscribe({
      next: (res) => {
        this.libros.set(res.data);
        this.total.set(res.total);
        this.loading.set(false);
      },
      error: () => this.loading.set(false)
    });
  }

  onFilterChange() {
    let q = { ...this.query() };
    // Si el campo ID está vacío o menor que 1, eliminar el filtro de ID
    if (!q.id || q.id < 1) {
      q.id = undefined;
      // Mantener otros filtros
      this.query.set({ ...q, page: 1 });
    } else {
      // Si hay ID, limpiar otros filtros y buscar solo por ID
      q.id = Number(q.id);
      this.query.set({ id: q.id });
    }
    this.fetchLibros();
  }

  onPageChange(page: number) {
    const q = this.query();
    const totalPages = Math.ceil((this.total() ?? 0) / (q.pageSize ?? 10));
    const newPage = Math.max(1, Math.min(page, totalPages));
    this.query.set({ ...q, page: newPage });
    this.fetchLibros();
  }
}
