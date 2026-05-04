import { HistorialInscripcionesDLL } from './HistorialInscripcionesDLL';

export class Nodo {
  carnet: string;
  nombre: string;
  email: string;
  historial: HistorialInscripcionesDLL;
  siguiente: Nodo | null = null;

  constructor(carnet: string, nombre: string, email: string) {
    this.carnet = carnet;
    this.nombre = nombre;
    this.email = email;
    this.historial = new HistorialInscripcionesDLL();
  }
}
