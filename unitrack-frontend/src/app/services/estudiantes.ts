import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Estudiante {
  carnet: string;
  nombre: string;
  email: string;
  historial?: any;
  siguiente?: any;
}

export interface Inscripcion {
  codigoCurso: string;
  nombreCurso: string;
  semestre: string;
  nota: number;
}

@Injectable({
  providedIn: 'root'
})
export class EstudiantesService {
  private apiUrl = 'http://localhost:8080/api/estudiantes';

  constructor(private http: HttpClient) {}

  listarTodos(): Observable<Estudiante[]> {
    return this.http.get<Estudiante[]>(this.apiUrl);
  }

  buscarPorCarnet(carnet: string): Observable<Estudiante> {
    return this.http.get<Estudiante>(`${this.apiUrl}/${carnet}`);
  }

  insertar(estudiante: Partial<Estudiante>): Observable<any> {
    return this.http.post(this.apiUrl, estudiante);
  }

  insertarAlInicio(estudiante: Partial<Estudiante>): Observable<any> {
    return this.http.post(`${this.apiUrl}/insertar-al-inicio`, estudiante);
  }

  insertarEnPosicion(estudiante: Partial<Estudiante>, posicion: number): Observable<any> {
    return this.http.post(`${this.apiUrl}/insertar-en-posicion`, { ...estudiante, posicion });
  }

  actualizar(carnet: string, datos: Partial<Estudiante>): Observable<any> {
    return this.http.put(`${this.apiUrl}/${carnet}`, datos);
  }

  eliminar(carnet: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${carnet}`);
  }

  invertir(): Observable<any> {
    return this.http.post(`${this.apiUrl}/invertir`, {});
  }

  obtenerHistorial(carnet: string): Observable<Inscripcion[]> {
    return this.http.get<Inscripcion[]>(`${this.apiUrl}/${carnet}/historial`);
  }

  agregarInscripcion(carnet: string, inscripcion: Inscripcion): Observable<any> {
    return this.http.post(`${this.apiUrl}/${carnet}/historial`, inscripcion);
  }

  eliminarInscripcion(carnet: string, codigoCurso: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${carnet}/historial/${codigoCurso}`);
  }

  obtenerHistorialOrdenado(carnet: string, criterio: string): Observable<Inscripcion[]> {
    return this.http.get<Inscripcion[]>(`${this.apiUrl}/${carnet}/historial/ordenado?criterio=${criterio}`);
  }
}
