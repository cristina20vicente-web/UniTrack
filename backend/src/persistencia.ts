import * as fs from 'fs';
import * as path from 'path';
import { EstudiantesLinkedList } from './EstudiantesLinkedList';

const RUTA_ARCHIVO = path.join(__dirname, '../data/estudiantes.json');

export function guardarDatos(lista: EstudiantesLinkedList): void {
  const estudiantes = lista.listarTodos().map(nodo => ({
    carnet: nodo.carnet,
    nombre: nodo.nombre,
    email: nodo.email,
    historial: nodo.historial.recorrerAdelante()
  }));

  const dir = path.dirname(RUTA_ARCHIVO);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }

  fs.writeFileSync(RUTA_ARCHIVO, JSON.stringify(estudiantes, null, 2));
}

export function cargarDatos(lista: EstudiantesLinkedList): void {
  if (!fs.existsSync(RUTA_ARCHIVO)) return;

  const contenido = fs.readFileSync(RUTA_ARCHIVO, 'utf-8');
  const estudiantes = JSON.parse(contenido);

  for (const est of estudiantes) {
    lista.insertarAlFinal(est.carnet, est.nombre, est.email);
    const nodo = lista.buscarPorCarnet(est.carnet);
    if (nodo && est.historial) {
      for (const inscripcion of est.historial) {
        nodo.historial.insertarAlFinal(inscripcion);
      }
    }
  }
}
