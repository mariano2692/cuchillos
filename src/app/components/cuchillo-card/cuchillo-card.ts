import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Cuchillo } from '../../interfaces/cuchillo';

@Component({
  selector: 'app-cuchillo-card',
  standalone: false,
  templateUrl: './cuchillo-card.html',
  styleUrl: './cuchillo-card.css',
})
export class CuchilloCard {
  @Input() cuchillo!: Cuchillo;
  @Output() agregarAlCarrito = new EventEmitter<Cuchillo>();

  agregar() {
    this.agregarAlCarrito.emit(this.cuchillo);
  }
}
