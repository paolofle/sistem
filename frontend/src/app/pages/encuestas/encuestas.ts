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
  nuevaOpcionTexto = ''; // Controla el campo de texto de la nueva opción

  formulario: any = {
    pregunta: '',
    fechaInicio: '',
    fechaFin: '',
    estado: 'Activa',
    opciones: [] // Almacenará { id, texto, votos }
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

  // Métodos para gestionar las opciones dinámicamente en el formulario
  agregarOpcion() {
    if (!this.nuevaOpcionTexto.trim()) {
      alert('Escribe el texto de la opción antes de añadirla');
      return;
    }
    this.formulario.opciones.push({
      id: Date.now() + Math.random(),
      texto: this.nuevaOpcionTexto.trim(),
      votos: 0 // Inicializa con 0 votos de manera predeterminada
    });
    this.nuevaOpcionTexto = '';
  }

  eliminarOpcion(index: number) {
    this.formulario.opciones.splice(index, 1);
  }

  // Simulación para poder interactuar y probar los resultados reales
  simularVoto(opcionId: number) {
    if (!this.seleccionado) return;
    
    // Incrementar voto en la opción seleccionada
    this.seleccionado.opciones = this.seleccionado.opciones.map((o: any) => 
      o.id === opcionId ? { ...o, votos: o.votos + 1 } : o
    );

    // Sincronizar con el arreglo maestro y guardar
    this.encuestas = this.encuestas.map(e => e.id === this.seleccionado.id ? this.seleccionado : e);
    this.guardarLocalStorage();
  }

  // Calcula el porcentaje total de una opción con base en el total de votos de la encuesta
  obtenerPorcentaje(opcionVotos: number, opciones: any[]): number {
    const totalVotos = opciones.reduce((sum, item) => sum + item.votos, 0);
    if (totalVotos === 0) return 0;
    return Math.round((opcionVotos / totalVotos) * 100);
  }

  obtenerTotalVotos(opciones: any[]): number {
    if (!opciones) return 0;
    return opciones.reduce((sum, item) => sum + item.votos, 0);
  }

  guardar() {
    if (!this.formulario.pregunta || !this.formulario.fechaInicio || !this.formulario.fechaFin) {
      alert('Completa todos los campos principales');
      return;
    }

    if (this.formulario.opciones.length < 2) {
      alert('Debes añadir al menos 2 opciones de respuesta para registrar la encuesta');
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
    this.formulario = { ...item, opciones: [...item.opciones] };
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
      estado: 'Activa',
      opciones: []
    };
    this.nuevaOpcionTexto = '';
    this.editando = false;
    this.idEditando = null;
    this.seleccionado = null;
  }
}