import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  standalone: false,
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  categorias = [
    { nombre: 'Chef', icono: '👨‍🍳', descripcion: 'Para cocina profesional' },
    { nombre: 'Caza', icono: '🏕️', descripcion: 'Resistentes y duraderos' },
    { nombre: 'Japonés', icono: '🎌', descripcion: 'Precisión y elegancia' },
    { nombre: 'Pan', icono: '🍞', descripcion: 'Filo serrado perfecto' },
  ];
}
