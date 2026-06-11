import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import * as XLSX from 'xlsx';

@Component({
  selector: 'app-votantes',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './votantes.html',
  styleUrls: ['./votantes.css']
})
export class Votantes implements OnInit {

  votantes: any[] = [];
  busqueda = '';
  seleccionado: any = null;

  ngOnInit() {
    const data = localStorage.getItem('votantes');
    if (data) {
      this.votantes = JSON.parse(data);
    }
  }

  cargarExcel(event: any) {
    const archivo = event.target.files[0];
    if (!archivo) return;

    const lector = new FileReader();

    lector.onload = (e: any) => {
      const data = new Uint8Array(e.target.result);
      const workbook = XLSX.read(data, {
        type: 'array'
      });

      const hoja = workbook.Sheets[workbook.SheetNames[0]];
      const datos: any[] = XLSX.utils.sheet_to_json(hoja);

      const nuevosVotantes = datos.map(
        (fila: any, index: number) => {
          const nombreVotante = fila.nombre || fila.Nombre || '';
          
          // Capturamos la foto si viene del Excel, si no, creamos un avatar automático con su nombre
          const fotoVotante = fila.foto || fila.Foto || `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(nombreVotante)}`;

          return {
            id: Date.now() + index,
            nombre: nombreVotante,
            dni: fila.dni || fila.DNI || '',
            fotoUrl: fotoVotante, // <--- Aquí guardamos la ruta de la cara
            estado: 'Activo',
            yaVoto: false
          };
        }
      );

      this.votantes = nuevosVotantes;
      this.guardarLocalStorage();
      alert('Votantes cargados correctamente con sus perfiles');
    };

    lector.readAsArrayBuffer(archivo);
  }

  ver(votante: any) {
    this.seleccionado = votante;
  }

  eliminar(id: number) {
    if (
      confirm(
        '¿Seguro que deseas eliminar este votante definitivamente?'
      )
    ) {
      this.votantes = this.votantes.filter(v => v.id !== id);
      this.guardarLocalStorage();
      this.seleccionado = null;
    }
  }

  eliminarTodos() {
    if (
      confirm(
        '¿Seguro que deseas eliminar todos los votantes?'
      )
    ) {
      this.votantes = [];
      localStorage.removeItem('votantes');
      this.seleccionado = null;
    }
  }

  votantesFiltrados() {
    return this.votantes.filter(v =>
      v.nombre
        .toLowerCase()
        .includes(this.busqueda.toLowerCase())
      ||
      v.dni
        .toString()
        .includes(this.busqueda)
    );
  }

  contarVotaron() {
    return this.votantes.filter(
      v => v.yaVoto === true
    ).length;
  }

  guardarLocalStorage() {
    localStorage.setItem(
      'votantes',
      JSON.stringify(this.votantes)
    );
  }

  obtenerIniciales(nombre: string) {
    return nombre
      .split(' ')
      .map(p => p[0])
      .join('')
      .substring(0, 2)
      .toUpperCase();
  }

}