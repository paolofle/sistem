import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-candidatos',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './candidatos.html',
  styleUrls: ['./candidatos.css']
})
export class Candidatos implements OnInit {

  candidatos: any[] = [];
  busqueda = '';
  filtroEstado = '';

  formulario: any = {
    nombre: '',
    partido: '',
    eleccion: '',
    estado: 'Activo'
  };

  editando = false;
  idEditando: number | null = null;
  seleccionado: any = null;

  ngOnInit() {
    const data = localStorage.getItem('candidatos');

    if (data) {
      this.candidatos = JSON.parse(data);
    } else {
      this.candidatos = [];
      this.guardarLocalStorage();
    }
  }

  guardar() {
    if (!this.formulario.nombre || !this.formulario.partido || !this.formulario.eleccion) {
      alert('Completa todos los campos');
      return;
    }

    if (this.editando && this.idEditando !== null) {
      this.candidatos = this.candidatos.map(c =>
        c.id === this.idEditando
          ? { ...this.formulario, id: this.idEditando }
          : c
      );
    } else {
      this.candidatos.push({
        ...this.formulario,
        id: Date.now()
      });
    }

    this.guardarLocalStorage();
    this.limpiar();
  }

  ver(item: any) {
    alert(
      `Candidato: ${item.nombre}\nPartido: ${item.partido}\nElección: ${item.eleccion}\nEstado: ${item.estado}`
    );
  }

  editar(item: any) {
    this.editando = true;
    this.idEditando = item.id;
    this.formulario = { ...item };
  }

  eliminar(id: number) {
    if (confirm('¿Seguro que deseas eliminar definitivamente?')) {
      this.candidatos = this.candidatos.filter(c => c.id !== id);
      this.guardarLocalStorage();
      this.limpiar();
    }
  }

  candidatosFiltrados() {
    return this.candidatos.filter(c => {
      const texto = `${c.nombre} ${c.partido} ${c.eleccion}`.toLowerCase();

      const coincideTexto = texto.includes(this.busqueda.toLowerCase());

      const coincideEstado = this.filtroEstado
        ? c.estado === this.filtroEstado
        : true;

      return coincideTexto && coincideEstado;
    });
  }

  contarEstado(estado: string) {
    return this.candidatos.filter(c => c.estado === estado).length;
  }

  obtenerIniciales(nombre: string) {
    return nombre
      .split(' ')
      .map(p => p[0])
      .join('')
      .substring(0, 2)
      .toUpperCase();
  }

  guardarLocalStorage() {
    localStorage.setItem('candidatos', JSON.stringify(this.candidatos));
  }

  limpiar() {
    this.formulario = {
      nombre: '',
      partido: '',
      eleccion: '',
      estado: 'Activo'
    };

    this.editando = false;
    this.idEditando = null;
    this.seleccionado = null;
  }
}