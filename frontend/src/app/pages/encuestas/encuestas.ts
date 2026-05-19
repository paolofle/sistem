import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-encuestas',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './encuestas.html',
  styleUrls: ['./encuestas.css']
})
export class Encuestas implements OnInit {

  encuestas: any[] = [];
  busqueda = '';
  filtroEstado = '';

  formulario: any = {
    pregunta: '',
    fechaInicio: '',
    fechaFin: '',
    estado: 'Activa'
  };

  editando = false;
  idEditando: number | null = null;
  seleccionado: any = null;

  ngOnInit() {
    const data = localStorage.getItem('encuestas');

    if (data) {
      this.encuestas = JSON.parse(data);
    } else {
      this.encuestas = [];
      this.guardarLocalStorage();
    }
  }

  guardar() {
    if (!this.formulario.pregunta || !this.formulario.fechaInicio || !this.formulario.fechaFin) {
      alert('Completa todos los campos');
      return;
    }

    if (this.formulario.fechaFin < this.formulario.fechaInicio) {
      alert('La fecha final no puede ser menor que la fecha de inicio');
      return;
    }

    if (this.editando && this.idEditando !== null) {
      this.encuestas = this.encuestas.map(e =>
        e.id === this.idEditando
          ? { ...this.formulario, id: this.idEditando }
          : e
      );
    } else {
      this.encuestas.push({
        ...this.formulario,
        id: Date.now()
      });
    }

    this.guardarLocalStorage();
    this.limpiar();
  }

  ver(item: any) {
    this.seleccionado = item;
  }

  editar(item: any) {
    this.editando = true;
    this.idEditando = item.id;
    this.formulario = { ...item };
  }

  eliminar(id: number) {
    if (confirm('¿Seguro que deseas eliminar definitivamente?')) {
      this.encuestas = this.encuestas.filter(e => e.id !== id);
      this.guardarLocalStorage();
      this.limpiar();
    }
  }

  encuestasFiltradas() {
    return this.encuestas.filter(e => {
      const coincideTexto = e.pregunta
        .toLowerCase()
        .includes(this.busqueda.toLowerCase());

      const coincideEstado = this.filtroEstado
        ? e.estado === this.filtroEstado
        : true;

      return coincideTexto && coincideEstado;
    });
  }

  contarEstado(estado: string) {
    return this.encuestas.filter(e => e.estado === estado).length;
  }

  guardarLocalStorage() {
    localStorage.setItem('encuestas', JSON.stringify(this.encuestas));
  }

  limpiar() {
    this.formulario = {
      pregunta: '',
      fechaInicio: '',
      fechaFin: '',
      estado: 'Activa'
    };

    this.editando = false;
    this.idEditando = null;
    this.seleccionado = null;
  }
}