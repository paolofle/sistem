import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-votar',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './votar.html',
  styleUrls: ['./votar.css']
})
export class Votar {

  dni = '';
  votante: any = null;
  mensaje = '';

  candidatos: any[] = [];
  votantes: any[] = [];

  constructor(private router: Router) {}

  ngOnInit() {

    this.candidatos = JSON.parse(
      localStorage.getItem('candidatos') || '[]'
    );

    this.votantes = JSON.parse(
      localStorage.getItem('votantes') || '[]'
    );

    const dniGuardado = localStorage.getItem('dniVotante');

    if (dniGuardado) {
      this.dni = dniGuardado;
      this.buscarVotante();
    }
  }

  buscarVotante() {

    this.mensaje = '';

    const encontrado = this.votantes.find(
      v => v.dni.toString() === this.dni.toString()
    );

    if (!encontrado) {

      this.votante = null;
      this.mensaje = 'El DNI no está registrado.';
      return;
    }

    if (encontrado.yaVoto) {

      this.votante = null;
      this.mensaje = 'Este votante ya emitió su voto.';
      return;
    }

    this.votante = encontrado;
  }

  votar(candidato: any) {

    if (!confirm(`¿Confirmas tu voto por ${candidato.nombre}?`)) {
      return;
    }

    let resultados = JSON.parse(
      localStorage.getItem('resultados') || '[]'
    );

    const existe = resultados.find(
      (r: any) => r.candidatoId === candidato.id
    );

    if (existe) {

      existe.votos += 1;

    } else {

      resultados.push({
        candidatoId: candidato.id,
        nombre: candidato.nombre,
        partido: candidato.partido,
        votos: 1
      });
    }

    this.votantes = this.votantes.map(v =>
      v.id === this.votante.id
        ? { ...v, yaVoto: true }
        : v
    );

    localStorage.setItem(
      'resultados',
      JSON.stringify(resultados)
    );

    localStorage.setItem(
      'votantes',
      JSON.stringify(this.votantes)
    );

    alert('Voto registrado correctamente');

    this.cerrarSesion();
  }

  cerrarSesion() {

    localStorage.removeItem('rol');
    localStorage.removeItem('sesion');
    localStorage.removeItem('dniVotante');

    this.router.navigate(['/login']);
  }
}