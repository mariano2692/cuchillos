import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Cuchillo } from '../interfaces/cuchillo';

@Injectable({ providedIn: 'root' })
export class CuchilloService {
  private apiUrl = 'https://6a3fe4069b6d371e838160c0.mockapi.io/cuchillos';

  constructor(private http: HttpClient) {}

  getAll(): Observable<Cuchillo[]> {
    return this.http.get<Cuchillo[]>(this.apiUrl);
  }

  getById(id: string): Observable<Cuchillo> {
    return this.http.get<Cuchillo>(`${this.apiUrl}/${id}`);
  }

  crear(cuchillo: Omit<Cuchillo, 'id'>): Observable<Cuchillo> {
    return this.http.post<Cuchillo>(this.apiUrl, cuchillo);
  }

  actualizar(id: string, cuchillo: Partial<Cuchillo>): Observable<Cuchillo> {
    return this.http.put<Cuchillo>(`${this.apiUrl}/${id}`, cuchillo);
  }

  eliminar(id: string): Observable<Cuchillo> {
    return this.http.delete<Cuchillo>(`${this.apiUrl}/${id}`);
  }
}
