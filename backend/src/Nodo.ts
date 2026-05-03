export class Nodo {
  carnet: string;
  nombre: string;
  email: string;
  siguiente: Nodo | null = null;

  constructor(carnet: string, nombre: string, email: string) {
    this.carnet = carnet;
    this.nombre = nombre;
    this.email = email;
  }
}
