import { Component } from '@angular/core';
import { Gallery } from './gallery/gallery';

// Componente raíz: solo monta la cabecera, la galería y el pie
@Component({
  selector: 'app-root',
  imports: [Gallery],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}
