import { Component, OnInit } from '@angular/core';
import { CarritoService } from '../../services/carrito';

@Component({
  selector: 'app-navbar',
  standalone: false,
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar implements OnInit {
  cantidadCarrito = 0;

  constructor(private carritoService: CarritoService) {}

  ngOnInit() {
    this.carritoService.getItems().subscribe(items => {
      this.cantidadCarrito = items.reduce((acc, i) => acc + i.cantidad, 0);
    });
  }
}
