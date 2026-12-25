import { Component, computed, signal } from '@angular/core';
import { Imagen } from '../models/imagen';
import { GalleryItem } from '../gallery-item/gallery-item';
import { Lightbox } from '../lightbox/lightbox';

// Componente principal: la galería. Guarda los datos y el estado de la vista
@Component({
  selector: 'app-gallery',
  imports: [GalleryItem, Lightbox],
  templateUrl: './gallery.html',
  styleUrl: './gallery.css',
})
export class Gallery {
  // Las imágenes se cargan desde este array del componente, no desde el HTML
  readonly imagenes: Imagen[] = [
    { id: 1, titulo: 'Mosaico I', descripcion: 'Rejilla geométrica en violetas y rosas', categoria: 'Geometría', miniatura: 'img/obra-01-thumb.webp', url: 'img/obra-01.webp' },
    { id: 2, titulo: 'Mosaico II', descripcion: 'Formas planas sobre fondo claro', categoria: 'Geometría', miniatura: 'img/obra-02-thumb.webp', url: 'img/obra-02.webp' },
    { id: 3, titulo: 'Mosaico III', descripcion: 'Teselado en verdes y amarillos', categoria: 'Geometría', miniatura: 'img/obra-03-thumb.webp', url: 'img/obra-03.webp' },
    { id: 4, titulo: 'Mosaico IV', descripcion: 'Círculos, cuadrados y triángulos sobre azul noche', categoria: 'Geometría', miniatura: 'img/obra-04-thumb.webp', url: 'img/obra-04.webp' },
    { id: 5, titulo: 'Marea I', descripcion: 'Líneas de onda sobre fondo claro', categoria: 'Ondas', miniatura: 'img/obra-05-thumb.webp', url: 'img/obra-05.webp' },
    { id: 6, titulo: 'Marea II', descripcion: 'Ondas en verdes sobre fondo oscuro', categoria: 'Ondas', miniatura: 'img/obra-06-thumb.webp', url: 'img/obra-06.webp' },
    { id: 7, titulo: 'Marea III', descripcion: 'Interferencia de ondas en tonos cálidos', categoria: 'Ondas', miniatura: 'img/obra-07-thumb.webp', url: 'img/obra-07.webp' },
    { id: 8, titulo: 'Marea IV', descripcion: 'Ondas senoidales en violetas', categoria: 'Ondas', miniatura: 'img/obra-08-thumb.webp', url: 'img/obra-08.webp' },
    { id: 9, titulo: 'Nebulosa I', descripcion: 'Partículas sobre fondo verde oscuro', categoria: 'Partículas', miniatura: 'img/obra-09-thumb.webp', url: 'img/obra-09.webp' },
    { id: 10, titulo: 'Nebulosa II', descripcion: 'Partículas sobre fondo azul noche', categoria: 'Partículas', miniatura: 'img/obra-10-thumb.webp', url: 'img/obra-10.webp' },
    { id: 11, titulo: 'Nebulosa III', descripcion: 'Nube de partículas en violetas', categoria: 'Partículas', miniatura: 'img/obra-11-thumb.webp', url: 'img/obra-11.webp' },
    { id: 12, titulo: 'Nebulosa IV', descripcion: 'Partículas sobre fondo claro', categoria: 'Partículas', miniatura: 'img/obra-12-thumb.webp', url: 'img/obra-12.webp' },
  ];

  // Lista de categorías sin repetir, sacada del propio array
  readonly categorias = ['Todas', ...new Set(this.imagenes.map(i => i.categoria))];

  categoriaActiva = signal('Todas');        // filtro elegido por el usuario
  indiceAbierto = signal<number | null>(null); // posición de la imagen ampliada, o null si no hay

  // Imágenes visibles: se recalcula solo cuando cambia el filtro
  filtradas = computed(() =>
    this.categoriaActiva() === 'Todas'
      ? this.imagenes
      : this.imagenes.filter(i => i.categoria === this.categoriaActiva()));

  // Imagen abierta en el visor, calculada a partir del índice
  abierta = computed(() => {
    const i = this.indiceAbierto();
    return i === null ? null : this.filtradas()[i];
  });

  filtrar(categoria: string): void {
    this.categoriaActiva.set(categoria);
  }

  abrir(imagen: Imagen): void {
    this.indiceAbierto.set(this.filtradas().indexOf(imagen));
  }

  cerrar(): void {
    this.indiceAbierto.set(null);
  }

  // Avanza o retrocede; con el módulo (%) pasa de la última a la primera y al revés
  mover(paso: number): void {
    const total = this.filtradas().length;
    this.indiceAbierto.update(i => (i === null ? null : (i + paso + total) % total));
  }
}
