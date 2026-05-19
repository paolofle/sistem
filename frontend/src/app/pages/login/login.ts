import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class Login {

  tipoUsuario = 'admin';

  usuario = '';
  password = '';
  dni = '';

  mensaje = '';

  constructor(private router: Router) {}

  ingresarAdmin() {

    if (this.usuario === 'admin' && this.password === '123456') {

      localStorage.setItem('rol', 'admin');
      localStorage.setItem('sesion', 'true');

      this.router.navigate(['/candidatos']);

    } else {

      this.mensaje = 'Usuario o contraseña incorrectos';
    }
  }

  ingresarVotante() {

    const votantes = JSON.parse(
      localStorage.getItem('votantes') || '[]'
    );

    const encontrado = votantes.find((v: any) =>
      v.dni.toString() === this.dni.toString()
    );

    if (!encontrado) {

      this.mensaje = 'DNI no registrado como votante';
      return;
    }

    localStorage.setItem('rol', 'votante');
    localStorage.setItem('sesion', 'true');
    localStorage.setItem('dniVotante', this.dni);

    this.router.navigate(['/votar']);
  }

  ingresar() {

    this.mensaje = '';

    if (this.tipoUsuario === 'admin') {

      this.ingresarAdmin();

    } else {

      this.ingresarVotante();
    }
  }
}