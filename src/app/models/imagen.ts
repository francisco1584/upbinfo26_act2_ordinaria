// Modelo de datos: describe cómo es cada imagen de la galería
export interface Imagen {
  id: number;          // identificador único, lo usa @for para seguir cada elemento
  titulo: string;      // título visible en la tarjeta y en el visor
  descripcion: string; // texto del visor y texto alternativo (accesibilidad)
  categoria: string;   // categoría por la que se filtra
  miniatura: string;   // imagen pequeña (600x400) para la rejilla
  url: string;         // imagen grande (1600x1067) para el visor ampliado
}
