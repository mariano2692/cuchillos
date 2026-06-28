import { Component, OnInit } from '@angular/core';
import { CarritoItem } from '../../interfaces/carrito-item';
import { CarritoService } from '../../services/carrito';

@Component({
  selector: 'app-carrito',
  standalone: false,
  templateUrl: './carrito.html',
  styleUrl: './carrito.css',
})
export class Carrito implements OnInit {
  items: CarritoItem[] = [];

  constructor(private carritoService: CarritoService) {}

  ngOnInit() {
    this.carritoService.getItems().subscribe(items => this.items = items);
  }

  eliminar(id: string) {
    this.carritoService.eliminar(id);
  }

  vaciar() {
    this.carritoService.vaciar();
  }

  get total() {
    return this.carritoService.total();
  }
}
