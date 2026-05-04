import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { EstudiantesService, Inscripcion } from '../../services/estudiantes';

@Component({
  selector: 'app-historial',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './historial.component.html',
  styleUrls: ['./historial.component.css']
})
export class HistorialComponent implements OnInit {
  carnet: string = '';
  historial: Inscripcion[] = [];
  nuevaInscripcion = { codigoCurso: '', nombreCurso: '', semestre: '', nota: 0 };
  indiceActual: number = 0;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private svc: EstudiantesService
  ) {}

  ngOnInit(): void {
    this.carnet = this.route.snapshot.paramMap.get('carnet') || '';
    this.cargarHistorial();
  }

  cargarHistorial(): void {
    this.svc.obtenerHistorial(this.carnet).subscribe(data => {
      this.historial = data;
      this.indiceActual = 0;
    });
  }

  agregar(): void {
    this.svc.agregarInscripcion(this.carnet, this.nuevaInscripcion).subscribe(() => {
      this.cargarHistorial();
      this.nuevaInscripcion = { codigoCurso: '', nombreCurso: '', semestre: '', nota: 0 };
    });
  }

  eliminar(codigoCurso: string): void {
    this.svc.eliminarInscripcion(this.carnet, codigoCurso).subscribe(() => this.cargarHistorial());
  }

  ordenarPorNota(): void {
    this.svc.obtenerHistorialOrdenado(this.carnet, 'nota').subscribe(data => this.historial = data);
  }

  ordenarPorSemestre(): void {
    this.svc.obtenerHistorialOrdenado(this.carnet, 'semestre').subscribe(data => this.historial = data);
  }

  anterior(): void {
    if (this.indiceActual > 0) this.indiceActual--;
  }

  siguiente(): void {
    if (this.indiceActual < this.historial.length - 1) this.indiceActual++;
  }

  volver(): void {
    this.router.navigate(['/estudiantes']);
  }
}