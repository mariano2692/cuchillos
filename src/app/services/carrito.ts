import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Cuchillo } from '../interfaces/cuchillo';
import { CarritoItem } from '../interfaces/carrito-item';

@Injectable({ providedIn: 'root' })
export class CarritoService {
  private items: CarritoItem[] = [];
  private items$ = new BehaviorSubject<CarritoItem[]>([]);

  getItems() {
    return this.items$.asObservable();
  }

  agregar(cuchillo: Cuchillo) {
    const existente = this.items.find(i => i.cuchillo.id === cuchillo.id);
    if (existente) {
      existente.cantidad++;
    } else {
      this.items.push({ cuchillo, cantidad: 1 });
    }
    this.items$.next([...this.items]);
  }

  eliminar(id: string) {
    this.items = this.items.filter(i => i.cuchillo.id !== id);
    this.items$.next([...this.items]);
  }

  vaciar() {
    this.items = [];
    this.items$.next([]);
  }

  total(): number {
    return this.items.reduce((acc, i) => acc + i.cuchillo.precio * i.cantidad, 0);
  }

  cantidad(): number {
    return this.items.reduce((acc, i) => acc + i.cantidad, 0);
  }
}
