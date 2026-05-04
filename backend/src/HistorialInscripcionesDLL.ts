import { NodoDLL } from './NodoDLL';
import { Inscripcion } from './models/Inscripcion';

export class HistorialInscripcionesDLL {
  private cabeza: NodoDLL | null = null;
  private cola: NodoDLL | null = null;
  private tamanio: number = 0;

  insertarAlInicio(inscripcion: Inscripcion): void {
    const nuevo = new NodoDLL(inscripcion);
    if (this.cabeza === null) {
      this.cabeza = nuevo;
      this.cola = nuevo;
    } else {
      nuevo.siguiente = this.cabeza;
      this.cabeza.anterior = nuevo;
      this.cabeza = nuevo;
    }
    this.tamanio++;
  }

  insertarAlFinal(inscripcion: Inscripcion): void {
    const nuevo = new NodoDLL(inscripcion);
    if (this.cola === null) {
      this.cabeza = nuevo;
      this.cola = nuevo;
    } else {
      nuevo.anterior = this.cola;
      this.cola.siguiente = nuevo;
      this.cola = nuevo;
    }
    this.tamanio++;
  }

  eliminarPorCodigoCurso(codigo: string): boolean {
    let actual = this.cabeza;
    while (actual !== null) {
      if (actual.inscripcion.codigoCurso === codigo) {
        if (actual.anterior) actual.anterior.siguiente = actual.siguiente;
        else this.cabeza = actual.siguiente;
        if (actual.siguiente) actual.siguiente.anterior = actual.anterior;
        else this.cola = actual.anterior;
        this.tamanio--;
        return true;
      }
      actual = actual.siguiente;
    }
    return false;
  }

  buscarPorCurso(codigo: string): Inscripcion | null {
    let actual = this.cabeza;
    while (actual !== null) {
      if (actual.inscripcion.codigoCurso === codigo) return actual.inscripcion;
      actual = actual.siguiente;
    }
    return null;
  }

  buscarPorSemestre(semestre: string): Inscripcion[] {
    const resultado: Inscripcion[] = [];
    let actual = this.cabeza;
    while (actual !== null) {
      if (actual.inscripcion.semestre === semestre) resultado.push(actual.inscripcion);
      actual = actual.siguiente;
    }
    return resultado;
  }

  recorrerAdelante(): Inscripcion[] {
    const lista: Inscripcion[] = [];
    let actual = this.cabeza;
    while (actual !== null) {
      lista.push(actual.inscripcion);
      actual = actual.siguiente;
    }
    return lista;
  }

  recorrerAtras(): Inscripcion[] {
    const lista: Inscripcion[] = [];
    let actual = this.cola;
    while (actual !== null) {
      lista.push(actual.inscripcion);
      actual = actual.anterior;
    }
    return lista;
  }

  ordenarPorNota(): void {
    if (!this.cabeza) return;
    let cambiado = true;
    while (cambiado) {
      cambiado = false;
      let actual = this.cabeza;
      while (actual.siguiente !== null) {
        if (actual.inscripcion.nota > actual.siguiente.inscripcion.nota) {
          const temp = actual.inscripcion;
          actual.inscripcion = actual.siguiente.inscripcion;
          actual.siguiente.inscripcion = temp;
          cambiado = true;
        }
        actual = actual.siguiente;
      }
    }
  }

  ordenarPorSemestre(): void {
    if (!this.cabeza) return;
    let cambiado = true;
    while (cambiado) {
      cambiado = false;
      let actual = this.cabeza;
      while (actual.siguiente !== null) {
        if (actual.inscripcion.semestre > actual.siguiente.inscripcion.semestre) {
          const temp = actual.inscripcion;
          actual.inscripcion = actual.siguiente.inscripcion;
          actual.siguiente.inscripcion = temp;
          cambiado = true;
        }
        actual = actual.siguiente;
      }
    }
  }

  obtenerTamanio(): number {
    return this.tamanio;
  }
}
