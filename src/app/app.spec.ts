import { TestBed } from '@angular/core/testing';
import { App } from './app';
import { Gallery } from './gallery/gallery';

describe('Galería', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [App] }).compileComponents();
  });

  it('pinta las 12 imágenes del array', async () => {
    const f = TestBed.createComponent(App);
    await f.whenStable();
    expect(f.nativeElement.querySelectorAll('app-gallery-item').length).toBe(12);
  });

  it('filtra por categoría', async () => {
    const f = TestBed.createComponent(Gallery);
    f.componentInstance.filtrar('Ondas');
    await f.whenStable();
    expect(f.nativeElement.querySelectorAll('app-gallery-item').length).toBe(4);
  });

  it('abre el visor al hacer clic y navega en bucle', async () => {
    const f = TestBed.createComponent(Gallery);
    await f.whenStable();
    (f.nativeElement.querySelector('.tarjeta') as HTMLButtonElement).click();
    await f.whenStable();
    expect(f.nativeElement.querySelector('app-lightbox')).toBeTruthy();
    f.componentInstance.mover(-1);
    expect(f.componentInstance.abierta()?.id).toBe(12);
    f.componentInstance.cerrar();
    await f.whenStable();
    expect(f.nativeElement.querySelector('app-lightbox')).toBeNull();
  });
});
