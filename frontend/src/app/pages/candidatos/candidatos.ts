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
    estado: 'Activo',
    fotoUrl: '',
    iconoPartido: ''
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

    // Normalizar espacios en el cargo escrito
    this.formulario.eleccion = this.formulario.eleccion.trim();

    if (!this.formulario.fotoUrl) {
      this.formulario.fotoUrl = `https://api.dicebear.com/7.x/lorelei/svg?seed=${encodeURIComponent(this.formulario.nombre)}`;
    }

    // Auto-asignación de iconos según el texto del partido
    const pLow = this.formulario.partido.toLowerCase();
    if (pLow.includes('azul')) this.formulario.iconoPartido = '🔷';
    else if (pLow.includes('rojo')) this.formulario.iconoPartido = '🔴';
    else if (pLow.includes('verde')) this.formulario.iconoPartido = '🌿';
    else if (pLow.includes('amarillo')) this.formulario.iconoPartido = '☀️';
    else this.formulario.iconoPartido = '🚩';

    if (this.editando && this.idEditando !== null) {
      this.candidatos = this.candidatos.map(c =>
        c.id === this.idEditando ? { ...this.formulario, id: this.idEditando } : c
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
    this.seleccionado = item;
  }

  cerrarModal() {
    this.seleccionado = null;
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

  // Genera la lista de cargos únicos basados en lo que el usuario ha escrito
  obtenerCargosExistentes(): string[] {
    const cargos = this.candidatos.map(c => c.eleccion);
    // Elimina duplicados ignorando mayúsculas/minúsculas y filtra vacíos
    const cargosUnicos = Array.from(new Set(cargos.map(cargo => cargo.toLowerCase())))
      .map(cargoMin => {
        const encontrado = this.candidatos.find(c => c.eleccion.toLowerCase() === cargoMin);
        return encontrado ? encontrado.eleccion : '';
      })
      .filter(cargo => cargo !== '');
    
    return cargosUnicos.sort();
  }

  // Agrupa y filtra los candidatos pertenecientes a un cargo específico
  obtenerCandidatosPorCargo(cargo: string) {
    return this.candidatos.filter(c => {
      const coincideCargo = c.eleccion.toLowerCase() === cargo.toLowerCase();
      const texto = `${c.nombre} ${c.partido}`.toLowerCase();
      const coincideTexto = texto.includes(this.busqueda.toLowerCase());
      const coincideEstado = this.filtroEstado ? c.estado === this.filtroEstado : true;

      return coincideCargo && coincideTexto && coincideEstado;
    });
  }

  // Estilos de color para las cabeceras de los diferentes cargos
  obtenerColorCabeceraCargo(cargo: string): string {
    const c = cargo.toLowerCase();
    if (c.includes('presidente')) return '#1e293b'; // Ch-blue oscuro
    if (c.includes('tesorero')) return '#475569';   // Ch-purple pizarra
    if (c.includes('secretario')) return '#0f766e'; // Teal oscuro
    if (c.includes('vocal')) return '#b45309';      // Ámbar oscuro
    return '#334155';                               // Gris por defecto para cargos nuevos
  }

  obtenerEstiloPartido(partido: string): { fondo: string, texto: string } {
    if (!partido) return { fondo: '#f1f5f9', texto: '#334155' };
    const p = partido.toLowerCase();
    if (p.includes('azul')) return { fondo: '#dbeafe', texto: '#1e40af' };
    if (p.includes('rojo')) return { fondo: '#fee2e2', texto: '#991b1b' };
    if (p.includes('verde')) return { fondo: '#dcfce7', texto: '#166534' };
    if (p.includes('amarillo')) return { fondo: '#fef9c3', texto: '#854d0e' };
    return { fondo: '#f1f5f9', texto: '#334155' };
  }

  contarEstado(estado: string) {
    return this.candidatos.filter(c => c.estado === estado).length;
  }

  guardarLocalStorage() {
    localStorage.setItem('candidatos', JSON.stringify(this.candidatos));
  }

  limpiar() {
    this.formulario = {
      nombre: '',
      partido: '',
      eleccion: '', 
      estado: 'Activo',
      fotoUrl: '',
      iconoPartido: ''
    };
    this.editando = false;
    this.idEditando = null;
    this.seleccionado = null;
  }
}