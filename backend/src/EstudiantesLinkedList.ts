import { Nodo } from './Nodo';

export class EstudiantesLinkedList {
  private cabeza: Nodo | null = null;
  private tamanio: number = 0;

  // Insertar al inicio
  insertarAlInicio(carnet: string, nombre: string, email: string): void {
    const nuevoNodo = new Nodo(carnet, nombre, email);
    nuevoNodo.siguiente = this.cabeza;
    this.cabeza = nuevoNodo;
    this.tamanio++;
  }

  // Insertar al final
  insertarAlFinal(carnet: string, nombre: string, email: string): void {
    const nuevoNodo = new Nodo(carnet, nombre, email);
    
    if (this.cabeza === null) {
      this.cabeza = nuevoNodo;
    } else {
      let actual = this.cabeza;
      while (actual.siguiente !== null) {
        actual = actual.siguiente;
      }
      actual.siguiente = nuevoNodo;
    }
    this.tamanio++;
  }

  // Insertar en posición específica
  insertarEnPosicion(carnet: string, nombre: string, email: string, posicion: number): boolean {
    if (posicion < 0 || posicion > this.tamanio) {
      return false;
    }

    if (posicion === 0) {
      this.insertarAlInicio(carnet, nombre, email);
      return true;
    }

    const nuevoNodo = new Nodo(carnet, nombre, email);
    let actual = this.cabeza;
    let anterior: Nodo | null = null;
    let contador = 0;

    while (contador < posicion && actual !== null) {
      anterior = actual;
      actual = actual.siguiente;
      contador++;
    }

    if (anterior !== null) {
      nuevoNodo.siguiente = anterior.siguiente;
      anterior.siguiente = nuevoNodo;
      this.tamanio++;
      return true;
    }

    return false;
  }

  // Buscar por carnet
  buscarPorCarnet(carnet: string): Nodo | null {
    let actual = this.cabeza;
    while (actual !== null) {
      if (actual.carnet === carnet) {
        return actual;
      }
      actual = actual.siguiente;
    }
    return null;
  }

  // Eliminar por carnet
  eliminarPorCarnet(carnet: string): boolean {
    if (this.cabeza === null) {
      return false;
    }

    if (this.cabeza.carnet === carnet) {
      this.cabeza = this.cabeza.siguiente;
      this.tamanio--;
      return true;
    }

    let actual = this.cabeza;
    while (actual.siguiente !== null) {
      if (actual.siguiente.carnet === carnet) {
        actual.siguiente = actual.siguiente.siguiente;
        this.tamanio--;
        return true;
      }
      actual = actual.siguiente;
    }

    return false;
  }

  // Listar todos
  listarTodos(): Nodo[] {
    const lista: Nodo[] = [];
    let actual = this.cabeza;
    while (actual !== null) {
      lista.push(actual);
      actual = actual.siguiente;
    }
    return lista;
  }

  // Obtener tamaño
  obtenerTamanio(): number {
    return this.tamanio;
  }

  // Invertir lista (in-place)
  invertir(): void {
    let anterior: Nodo | null = null;
    let actual = this.cabeza;
    let siguiente: Nodo | null = null;

    while (actual !== null) {
      siguiente = actual.siguiente;
      actual.siguiente = anterior;
      anterior = actual;
      actual = siguiente;
    }

    this.cabeza = anterior;
  }

  // Obtener cabeza
  obtenerCabeza(): Nodo | null {
    return this.cabeza;
  }
}
