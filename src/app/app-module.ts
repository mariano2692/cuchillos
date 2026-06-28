import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { provideHttpClient } from '@angular/common/http';
import { ReactiveFormsModule } from '@angular/forms';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Home } from './pages/home/home';
import { Catalogo } from './pages/catalogo/catalogo';
import { Detalle } from './pages/detalle/detalle';
import { Carrito } from './pages/carrito/carrito';
import { Admin } from './pages/admin/admin';
import { Navbar } from './components/navbar/navbar';
import { CuchilloCard } from './components/cuchillo-card/cuchillo-card';
import { CarritoItem } from './components/carrito-item/carrito-item';

@NgModule({
  declarations: [App, Home, Catalogo, Detalle, Carrito, Admin, Navbar, CuchilloCard, CarritoItem],
  imports: [BrowserModule, AppRoutingModule, ReactiveFormsModule],
  providers: [provideBrowserGlobalErrorListeners(), provideHttpClient()],
  bootstrap: [App],
})
export class AppModule {}
