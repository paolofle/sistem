import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  private url = 'http://localhost:3000';

  constructor(private http: HttpClient) {}

  listar(tabla: string): Observable<any[]> {
    return this.http.get<any[]>(`${this.url}/${tabla}`);
  }

  crear(tabla: string, data: any): Observable<any> {
    return this.http.post(`${this.url}/${tabla}`, data);
  }

  actualizar(tabla: string, id: number, data: any): Observable<any> {
    return this.http.put(`${this.url}/${tabla}/${id}`, data);
  }

  eliminar(tabla: string, id: number): Observable<any> {
    return this.http.delete(`${this.url}/${tabla}/${id}`);
  }
}