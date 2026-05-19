import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-resultados',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './resultados.html',
  styleUrls: ['./resultados.css']
})
export class Resultados {

  resultados: any[] = [];
  votantes: any[] = [];

  ngOnInit() {
    this.resultados = JSON.parse(localStorage.getItem('resultados') || '[]');
    this.votantes = JSON.parse(localStorage.getItem('votantes') || '[]');
  }

  totalVotos() {
    return this.resultados.reduce((total, r) => total + Number(r.votos), 0);
  }

  totalVotantes() {
    return this.votantes.length;
  }

  porcentajeParticipacion() {
    if (this.totalVotantes() === 0) return 0;
    return Math.round((this.totalVotos() / this.totalVotantes()) * 100);
  }

  ganador() {
    if (this.resultados.length === 0) return 'Sin resultados';

    const ordenados = [...this.resultados].sort((a, b) => b.votos - a.votos);
    return ordenados[0].nombre;
  }

  porcentaje(votos: number) {
    if (this.totalVotos() === 0) return 0;
    return Math.round((votos / this.totalVotos()) * 100);
  }

  limpiarResultados() {
    if (confirm('¿Seguro que deseas borrar todos los resultados?')) {
      localStorage.removeItem('resultados');
      this.resultados = [];
    }
  }
}