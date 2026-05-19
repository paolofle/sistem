import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-votaciones',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './votaciones.html',
  styleUrls: ['./votaciones.css']
})
export class Votaciones implements OnInit {

  votaciones: any[] = [];
  busqueda = '';
  filtroEstado = '';

  formulario: any = {
    titulo: '',
    fechaInicio: '',
    fechaFin: '',
    estado: 'Activa',
    votos: 0
  };

  editando = false;
  idEditando: number | null = null;

  ngOnInit() {
    const data = localStorage.getItem('votaciones');

    if (data) {
      this.votaciones = JSON.parse(data);
    } else {
      this.votaciones = [];
      this.guardarLocalStorage();
    }
  }

  guardar() {
    if (!this.formulario.titulo || !this.formulario.fechaInicio || !this.formulario.fechaFin) {
      alert('Completa todos los campos');
      return;
    }

    if (this.formulario.fechaFin < this.formulario.fechaInicio) {
      alert('La fecha final no puede ser menor que la fecha de inicio');
      return;
    }

    if (this.editando && this.idEditando !== null) {
      this.votaciones = this.votaciones.map(v =>
        v.id === this.idEditando
          ? { ...this.formulario, id: this.idEditando }
          : v
      );
    } else {
      this.votaciones.push({
        ...this.formulario,
        id: Date.now()
      });
    }

    this.guardarLocalStorage();
    this.limpiar();
  }

  ver(item: any) {
    alert(
      `Votación: ${item.titulo}\nInicio: ${item.fechaInicio}\nFin: ${item.fechaFin}\nEstado: ${item.estado}\nVotos: ${item.votos}`
    );
  }

  editar(item: any) {
    this.editando = true;
    this.idEditando = item.id;
    this.formulario = { ...item };
  }

  eliminar(id: number) {
    if (confirm('¿Seguro que deseas eliminar definitivamente?')) {
      this.votaciones = this.votaciones.filter(v => v.id !== id);
      this.guardarLocalStorage();
      this.limpiar();
    }
  }

  votacionesFiltradas() {
    return this.votaciones.filter(v => {
      const coincideTexto = v.titulo
        .toLowerCase()
        .includes(this.busqueda.toLowerCase());

      const coincideEstado = this.filtroEstado
        ? v.estado === this.filtroEstado
        : true;

      return coincideTexto && coincideEstado;
    });
  }

  totalVotos() {
    return this.votaciones.reduce(
      (total, v) => total + Number(v.votos),
      0
    );
  }

  guardarLocalStorage() {
    localStorage.setItem('votaciones', JSON.stringify(this.votaciones));
  }

  limpiar() {
    this.formulario = {
      titulo: '',
      fechaInicio: '',
      fechaFin: '',
      estado: 'Activa',
      votos: 0
    };

    this.editando = false;
    this.idEditando = null;
  }
}