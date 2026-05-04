import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { EstudiantesService, Estudiante } from '../../services/estudiantes';

@Component({
  selector: 'app-estudiantes',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './estudiantes.component.html',
  styleUrls: ['./estudiantes.component.css']
})
export class EstudiantesComponent implements OnInit {
  estudiantes: Estudiante[] = [];
  nuevoEstudiante = { carnet: '', nombre: '', email: '' };
  posicion: number = 0;
  modoInsercion: string = 'final';

  constructor(private svc: EstudiantesService, private router: Router) {}

  ngOnInit(): void {
    this.cargarEstudiantes();
  }

  cargarEstudiantes(): void {
    this.svc.listarTodos().subscribe(data => {
      this.estudiantes = data;
    });
  }

  insertar(): void {
    if (this.modoInsercion === 'final') {
      this.svc.insertar(this.nuevoEstudiante).subscribe(() => {
        this.cargarEstudiantes();
        this.limpiarFormulario();
      });
    } else if (this.modoInsercion === 'posicion') {
      this.svc.insertarEnPosicion(this.nuevoEstudiante, this.posicion).subscribe(() => {
        this.cargarEstudiantes();
        this.limpiarFormulario();
      });
    }
  }

  eliminar(carnet: string): void {
    this.svc.eliminar(carnet).subscribe(() => this.cargarEstudiantes());
  }

  invertir(): void {
    this.svc.invertir().subscribe(() => this.cargarEstudiantes());
  }

  verHistorial(carnet: string): void {
    this.router.navigate(['/historial', carnet]);
  }

  limpiarFormulario(): void {
    this.nuevoEstudiante = { carnet: '', nombre: '', email: '' };
    this.posicion = 0;
  }
}