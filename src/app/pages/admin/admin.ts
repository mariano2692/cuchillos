import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Cuchillo } from '../../interfaces/cuchillo';
import { CuchilloService } from '../../services/cuchillo';

@Component({
  selector: 'app-admin',
  standalone: false,
  templateUrl: './admin.html',
  styleUrl: './admin.css',
})
export class Admin implements OnInit {
  cuchillos: Cuchillo[] = [];
  form: FormGroup;
  editandoId: string | null = null;
  mensaje = '';
  cargando = true;

  constructor(private fb: FormBuilder, private cuchilloService: CuchilloService, private cdr: ChangeDetectorRef) {
    this.form = this.fb.group({
      nombre: ['', [Validators.required, Validators.minLength(3)]],
      descripcion: ['', [Validators.required, Validators.minLength(10)]],
      precio: [null, [Validators.required, Validators.min(1)]],
      categoria: ['', Validators.required],
      material: ['', Validators.required],
      longitud: [null, [Validators.required, Validators.min(1)]],
      imagen: ['', [Validators.required, Validators.pattern('https?://.+')]],
    });
  }

  ngOnInit() {
    this.cargarCuchillos();
  }

  cargarCuchillos() {
    this.cargando = true;
    this.cuchilloService.getAll().subscribe({
      next: (data) => { this.cuchillos = data; this.cargando = false; this.cdr.detectChanges(); },
      error: () => { this.cargando = false; this.cdr.detectChanges(); }
    });
  }

  guardar() {
    if (this.form.invalid) return;
    const datos = this.form.value;
    if (this.editandoId) {
      this.cuchilloService.actualizar(this.editandoId, datos).subscribe({
        next: () => { this.mostrarMensaje('Cuchillo actualizado'); this.resetForm(); this.cargarCuchillos(); },
        error: () => this.mostrarMensaje('Error al actualizar')
      });
    } else {
      this.cuchilloService.crear(datos).subscribe({
        next: () => { this.mostrarMensaje('Cuchillo creado'); this.resetForm(); this.cargarCuchillos(); },
        error: () => this.mostrarMensaje('Error al crear')
      });
    }
  }

  editar(cuchillo: Cuchillo) {
    this.editandoId = cuchillo.id;
    this.form.patchValue(cuchillo);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  eliminar(id: string) {
    if (!confirm('¿Eliminar este cuchillo?')) return;
    this.cuchilloService.eliminar(id).subscribe({
      next: () => { this.mostrarMensaje('Cuchillo eliminado'); this.cargarCuchillos(); },
      error: () => this.mostrarMensaje('Error al eliminar')
    });
  }

  resetForm() {
    this.form.reset();
    this.editandoId = null;
  }

  mostrarMensaje(msg: string) {
    this.mensaje = msg;
    setTimeout(() => this.mensaje = '', 2500);
  }
}
