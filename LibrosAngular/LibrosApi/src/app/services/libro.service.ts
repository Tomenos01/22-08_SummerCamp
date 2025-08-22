import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { Libro } from '../models/libro.model';

export interface LibroQuery {
  id?: number;
  genero?: string;
  autor?: string;
  page?: number;
  pageSize?: number;
}

@Injectable({ providedIn: 'root' })
export class LibroService {
  private apiUrl = 'https://localhost:7156/api/Libro';

  constructor(private http: HttpClient) {}

  getLibros(query: LibroQuery): Observable<{ data: Libro[]; total: number }> {
    // Si hay id, buscar por /api/Libro/{id}
    if (query.id !== undefined && query.id !== null) {
      return this.http.get<any>(`${this.apiUrl}/${query.id}`).pipe(
        map(res => ({
          data: res ? [{ ...res, anioPublicacion: res["añoPublicacion"] }] : [],
          total: res ? 1 : 0
        }))
      );
    } else {
      let params = new HttpParams();
      if (query.genero) params = params.set('genero', query.genero);
      if (query.autor) params = params.set('autor', query.autor);
      params = params.set('pageNumber', String(query.page ?? 1));
      params = params.set('pageSize', String(query.pageSize ?? 10));
      return this.http.get<any>(this.apiUrl, { params }).pipe(
        map(res => ({
          data: Array.isArray(res.libros)
            ? res.libros.map((l: any) => ({ ...l, anioPublicacion: l["añoPublicacion"] }))
            : res.libros
              ? [{ ...res.libros, anioPublicacion: res.libros["añoPublicacion"] }]
              : [],
          total: res.totalRegistros ?? (Array.isArray(res.libros) ? res.libros.length : res.libros ? 1 : 0)
        }))
      );
    }
  }
}
