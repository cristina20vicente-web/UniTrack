import { Inscripcion } from './models/Inscripcion';

export class NodoDLL {
  inscripcion: Inscripcion;
  anterior: NodoDLL | null = null;
  siguiente: NodoDLL | null = null;

  constructor(inscripcion: Inscripcion) {
    this.inscripcion = inscripcion;
  }
}
