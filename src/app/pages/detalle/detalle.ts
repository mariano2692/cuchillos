import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Cuchillo } from '../../interfaces/cuchillo';
import { CuchilloService } from '../../services/cuchillo';
import { CarritoService } from '../../services/carrito';

@Component({
  selector: 'app-detalle',
  standalone: false,
  templateUrl: './detalle.html',
  styleUrl: './detalle.css',
})
export class Detalle implements OnInit {
  cuchillo: Cuchillo | null = null;
  cargando = true;
  mensaje = '';

  constructor(
    private route: ActivatedRoute,
    private cuchilloService: CuchilloService,
    private carritoService: CarritoService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id')!;
    this.cuchilloService.getById(id).subscribe({
      next: (data) => {
        this.cuchillo = data;
        this.cargando = false;
        this.cdr.detectChanges();
      },
      error: () => { this.cargando = false; this.cdr.detectChanges(); }
    });
  }

  agregar() {
    if (this.cuchillo) {
      this.carritoService.agregar(this.cuchillo);
      this.mensaje = 'Agregado al carrito';
      setTimeout(() => this.mensaje = '', 2500);
    }
  }
}
