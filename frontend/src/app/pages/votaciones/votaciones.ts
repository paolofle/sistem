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
  candidatosDisponibles: any[] = [];
  busqueda = '';
  filtroEstado = '';

  formulario: any = {
    titulo: '',
    fechaInicio: '',
    fechaFin: '',
    estado: 'Activa',
    votosEsperados: 100,
    candidatosInscritos: []
  };

  editando = false;
  idEditando: number | null = null;
  seleccionado: any = null;

  ngOnInit() {
    // Cargar Votaciones de la persistencia local
    const dataVotaciones = localStorage.getItem('votaciones');
    if (dataVotaciones) {
      this.votaciones = JSON.parse(dataVotaciones);
    } else {
      this.votaciones = [];
      this.guardarLocalStorage();
    }

    // Vincular con los candidatos del primer módulo
    const dataCandidatos = localStorage.getItem('candidatos');
    if (dataCandidatos) {
      this.candidatosDisponibles = JSON.parse(dataCandidatos);
    }
  }

  toggleCandidato(candidato: any, event: any) {
    if (event.target.checked) {
      this.formulario.candidatosInscritos.push({
        id: candidato.id,
        nombre: candidato.nombre,
        partido: candidato.partido,
        votos: 0
      });
    } else {
      this.formulario.candidatosInscritos = this.formulario.candidatosInscritos.filter(
        (c: any) => c.id !== candidato.id
      );
    }
  }

  estaInscrito(candidatoId: number): boolean {
    return this.formulario.candidatosInscritos.some((c: any) => c.id === candidatoId);
  }

  registrarVotoSimulado(candidatoId: number) {
    if (!this.seleccionado || this.seleccionado.estado !== 'Activa') return;

    this.seleccionado.candidatosInscritos = this.seleccionado.candidatosInscritos.map((c: any) => {
      if (c.id === candidatoId) {
        return { ...c, votos: c.votos + 1 };
      }
      return c;
    });

    this.votaciones = this.votaciones.map(v => v.id === this.seleccionado.id ? this.seleccionado : v);
    this.guardarLocalStorage();
  }

  obtenerVotosEmitidos(votacion: any): number {
    if (!votacion.candidatosInscritos) return 0;
    return votacion.candidatosInscritos.reduce((sum: number, c: any) => sum + c.votos, 0);
  }

  totalVotos(): number {
    return this.votaciones.reduce((total, v) => total + this.obtenerVotosEmitidos(v), 0);
  }

  obtenerPorcentajeParticipacion(votacion: any): number {
    const emitidos = this.obtenerVotosEmitidos(votacion);
    const esperados = votacion.votosEsperados || 1;
    const porcentaje = Math.round((emitidos / esperados) * 100);
    return porcentaje > 100 ? 100 : porcentaje;
  }

  obtenerPorcentajeCandidato(votosCandidato: number, candidatos: any[]): number {
    const total = candidatos.reduce((sum, c) => sum + c.votos, 0);
    if (total === 0) return 0;
    return Math.round((votosCandidato / total) * 100);
  }

  obtenerGanador(candidatos: any[]): string {
    if (!candidatos || candidatos.length === 0) return 'Ninguno';
    const maxVotos = Math.max(...candidatos.map(c => c.votos));
    if (maxVotos === 0) return 'Sin votos emitidos';
    
    const ganadores = candidatos.filter(c => c.votos === maxVotos);
    if (ganadores.length > 1) return 'Empate Técnico';
    return `${ganadores[0].nombre} (${ganadores[0].partido})`;
  }

  guardar() {
    if (!this.formulario.titulo || !this.formulario.fechaInicio || !this.formulario.fechaFin) {
      alert('Por favor, rellene todos los campos obligatorios');
      return;
    }

    if (this.formulario.fechaFin < this.formulario.fechaInicio) {
      alert('La fecha de cierre no puede ser previa a la de apertura');
      return;
    }

    if (this.formulario.candidatosInscritos.length === 0) {
      alert('Debe seleccionar al menos un candidato para abrir el proceso de votación');
      return;
    }

    if (this.editando && this.idEditando !== null) {
      this.votaciones = this.votaciones.map(v =>
        v.id === this.idEditando ? { ...this.formulario, id: this.idEditando } : v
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
    this.seleccionado = item;
  }

  cerrarModal() {
    this.seleccionado = null;
  }

  editar(item: any) {
    this.editando = true;
    this.idEditando = item.id;
    this.formulario = { ...item, candidatosInscritos: [...item.candidatosInscritos] };
  }

  eliminar(id: number) {
    if (confirm('¿Desea eliminar este registro de votación permanentemente?')) {
      this.votaciones = this.votaciones.filter(v => v.id !== id);
      this.guardarLocalStorage();
      this.limpiar();
    }
  }

  votacionesFiltradas() {
    return this.votaciones.filter(v => {
      const coincideTexto = v.titulo.toLowerCase().includes(this.busqueda.toLowerCase());
      const coincideEstado = this.filtroEstado ? v.estado === this.filtroEstado : true;
      return coincideTexto && coincideEstado;
    });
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
      votosEsperados: 100,
      candidatosInscritos: []
    };
    this.editando = false;
    this.idEditando = null;
    this.seleccionado = null;
  }
}