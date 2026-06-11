import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-resultados',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './resultados.html',
  styleUrls: ['./resultados.css']
})
export class Resultados implements OnInit {

  resultados: any[] = [];
  votantes: any[] = [];

  ngOnInit() {
    this.cargarDatos();
  }

  cargarDatos() {
    this.resultados = JSON.parse(localStorage.getItem('resultados') || '[]');
    this.votantes = JSON.parse(localStorage.getItem('votantes') || '[]');
  }

  totalVotos(): number {
    return this.resultados.reduce((total, r) => total + Number(r.votos || 0), 0);
  }

  totalVotantes(): number {
    return this.votantes.length;
  }

  porcentajeParticipacion(): number {
    if (this.totalVotantes() === 0) return 0;
    const calculo = Math.round((this.totalVotos() / this.totalVotantes()) * 100);
    return calculo > 100 ? 100 : calculo; 
  }

  ganador(): string {
    if (this.resultados.length === 0) return 'Sin resultados';
    
    const tieneVotos = this.resultados.some(r => Number(r.votos) > 0);
    if (!tieneVotos) return 'Sin votos emitidos';

    const maxVotos = Math.max(...this.resultados.map(r => Number(r.votos || 0)));
    const ganadores = this.resultados.filter(r => Number(r.votos) === maxVotos);

    if (ganadores.length > 1) {
      return 'Empate Técnico';
    }

    return ganadores[0].nombre;
  }

  porcentaje(votos: number): number {
    if (this.totalVotos() === 0) return 0;
    return Math.round((Number(votos) / this.totalVotos()) * 100);
  }

  limpiarResultados() {
    if (confirm('¿Seguro que deseas borrar todos los resultados y reiniciar el escrutinio?')) {
      localStorage.removeItem('resultados');
      this.resultados = [];
    }
  }
}