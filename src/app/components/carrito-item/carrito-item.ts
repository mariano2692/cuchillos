import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CarritoItem as ICarritoItem } from '../../interfaces/carrito-item';

@Component({
  selector: 'app-carrito-item',
  standalone: false,
  templateUrl: './carrito-item.html',
  styleUrl: './carrito-item.css',
})
export class CarritoItem {
  @Input() item!: ICarritoItem;
  @Output() eliminar = new EventEmitter<string>();

  onEliminar() {
    this.eliminar.emit(this.item.cuchillo.id);
  }
}
