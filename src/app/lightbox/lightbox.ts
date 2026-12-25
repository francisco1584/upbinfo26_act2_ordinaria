import { AfterViewInit, Component, ElementRef, HostListener, input, output, viewChild } from '@angular/core';
import { Imagen } from '../models/imagen';

// Componente hijo: visor que muestra la imagen ampliada encima de la galería
@Component({
  selector: 'app-lightbox',
  templateUrl: './lightbox.html',
  styleUrl: './lightbox.css',
})
export class Lightbox implements AfterViewInit {
  imagen = input.required<Imagen>(); // imagen que se está viendo
  posicion = input.required<number>(); // número de la imagen (empieza en 1)
  total = input.required<number>();    // cuántas imágenes hay en la vista actual
  cerrar = output<void>();             // pide al padre cerrar el visor
  anterior = output<void>();           // pide al padre la imagen anterior
  siguiente = output<void>();          // pide al padre la imagen siguiente

  private botonCerrar = viewChild.required<ElementRef<HTMLButtonElement>>('botonCerrar');

  // Al abrirse, el foco pasa al botón de cerrar (usable con teclado)
  ngAfterViewInit(): void {
    this.botonCerrar().nativeElement.focus();
  }

  // Atajos de teclado: Esc cierra, flechas cambian de imagen
  @HostListener('document:keydown', ['$event'])
  teclado(evento: KeyboardEvent): void {
    if (evento.key === 'Escape') this.cerrar.emit();
    if (evento.key === 'ArrowLeft') this.anterior.emit();
    if (evento.key === 'ArrowRight') this.siguiente.emit();
  }
}
