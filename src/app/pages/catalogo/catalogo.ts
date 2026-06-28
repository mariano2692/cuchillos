import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { Cuchillo } from '../../interfaces/cuchillo';
import { CuchilloService } from '../../services/cuchillo';
import { CarritoService } from '../../services/carrito';

@Component({
  selector: 'app-catalogo',
  standalone: false,
  templateUrl: './catalogo.html',
  styleUrl: './catalogo.css',
})
export class Catalogo implements OnInit {
  cuchillos: Cuchillo[] = [];
  cargando = true;
  error = false;
  mensaje = '';

  constructor(
    private cuchilloService: CuchilloService,
    private carritoService: CarritoService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.cuchilloService.getAll().subscribe({
      next: (data) => {
        this.cuchillos = data;
        this.cargando = false;
        this.cdr.detectChanges();
      },
      error: () => {
        this.error = true;
        this.cargando = false;
        this.cdr.detectChanges();
      }
    });
  }

  agregarAlCarrito(cuchillo: Cuchillo) {
    this.carritoService.agregar(cuchillo);
    this.mensaje = `"${cuchillo.nombre}" agregado al carrito`;
    setTimeout(() => this.mensaje = '', 2500);
  }
}
