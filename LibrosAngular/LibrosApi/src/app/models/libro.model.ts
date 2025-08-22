export interface Libro {
  id: number;
  titulo: string;
  autor: string;
  genero: string;
  descripcion: string;
  anioPublicacion: number;
  idioma?: string;
  // Agrega otros campos según la respuesta de tu API
}
