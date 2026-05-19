import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-elecciones',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './elecciones.html',
  styleUrls: ['./elecciones.css']
})
export class Elecciones implements OnInit {

  elecciones: any[] = [];
  busqueda = '';

  formulario: any = {
    nombre: '',
    fechaInicio: '',
    fechaFin: '',
    estado: 'Activa'
  };

  editando = false;
  idEditando: number | null = null;

  ngOnInit() {
    const data = localStorage.getItem('elecciones');

    if (data) {
      this.elecciones = JSON.parse(data);
    } else {
      this.elecciones = [];
      this.guardarLocalStorage();
    }
  }

  guardar() {
    if (!this.formulario.nombre || !this.formulario.fechaInicio || !this.formulario.fechaFin) {
      alert('Completa todos los campos');
      return;
    }

    if (this.formulario.fechaFin < this.formulario.fechaInicio) {
      alert('La fecha final no puede ser menor que la fecha de inicio');
      return;
    }

    if (this.editando && this.idEditando !== null) {
      this.elecciones = this.elecciones.map(e =>
        e.id === this.idEditando
          ? { ...this.formulario, id: this.idEditando }
          : e
      );
    } else {
      this.elecciones.push({
        ...this.formulario,
        id: Date.now()
      });
    }

    this.guardarLocalStorage();
    this.limpiar();
  }

  ver(item: any) {
    alert(
      `Elección: ${item.nombre}\nInicio: ${item.fechaInicio}\nFin: ${item.fechaFin}\nEstado: ${item.estado}`
    );
  }

  editar(item: any) {
    this.editando = true;
    this.idEditando = item.id;
    this.formulario = { ...item };
  }

  eliminar(id: number) {
    if (confirm('¿Seguro que deseas eliminar definitivamente?')) {
      this.elecciones = this.elecciones.filter(e => e.id !== id);
      this.guardarLocalStorage();
      this.limpiar();
    }
  }

  eleccionesFiltradas() {
    return this.elecciones.filter(e =>
      e.nombre.toLowerCase().includes(this.busqueda.toLowerCase())
    );
  }

  contarEstado(estado: string) {
    return this.elecciones.filter(e => e.estado === estado).length;
  }

  guardarLocalStorage() {
    localStorage.setItem('elecciones', JSON.stringify(this.elecciones));
  }

  limpiar() {
    this.formulario = {
      nombre: '',
      fechaInicio: '',
      fechaFin: '',
      estado: 'Activa'
    };

    this.editando = false;
    this.idEditando = null;
  }
}