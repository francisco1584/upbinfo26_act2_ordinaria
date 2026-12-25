import { Component, input, output } from '@angular/core';
import { Imagen } from '../models/imagen';

// Componente hijo: representa UNA imagen de la galería (tarjeta)
@Component({
  selector: 'app-gallery-item',
  templateUrl: './gallery-item.html',
  styleUrl: './gallery-item.css',
})
export class GalleryItem {
  imagen = input.required<Imagen>(); // dato que recibe del padre (property binding)
  seleccionar = output<Imagen>();    // evento que emite al padre cuando se hace clic

  // Al hacer clic (o pulsar Enter) avisa al padre de qué imagen se ha elegido
  abrir(): void {
    this.seleccionar.emit(this.imagen());
  }
}
