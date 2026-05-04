import { Request, Response } from 'express';
import { EstudiantesLinkedList } from '../EstudiantesLinkedList';

export class HistorialController {
  private lista: EstudiantesLinkedList;
  private guardar: () => void;

  constructor(lista: EstudiantesLinkedList, guardar: () => void) {
    this.lista = lista;
    this.guardar = guardar;
  }

  obtenerHistorial = (req: Request, res: Response) => {
    const carnet = req.params['carnet'] as string;
    const estudiante = this.lista.buscarPorCarnet(carnet);
    if (!estudiante) return res.status(404).json({ error: 'Estudiante no encontrado' });
    res.json(estudiante.historial.recorrerAdelante());
  };

  agregarInscripcion = (req: Request, res: Response) => {
    const carnet = req.params['carnet'] as string;
    const { codigoCurso, nombreCurso, semestre, nota } = req.body;
    if (!codigoCurso || !nombreCurso || !semestre || nota === undefined) {
      return res.status(400).json({ error: 'Faltan datos requeridos' });
    }
    const estudiante = this.lista.buscarPorCarnet(carnet);
    if (!estudiante) return res.status(404).json({ error: 'Estudiante no encontrado' });
    if (estudiante.historial.buscarPorCurso(codigoCurso)) {
      return res.status(409).json({ error: 'El curso ya existe en el historial' });
    }
    estudiante.historial.insertarAlFinal({ codigoCurso, nombreCurso, semestre, nota });
    this.guardar();
    res.status(201).json({ mensaje: 'Inscripción agregada' });
  };

  eliminarInscripcion = (req: Request, res: Response) => {
    const carnet = req.params['carnet'] as string;
    const codigoCurso = req.params['codigoCurso'] as string;
    const estudiante = this.lista.buscarPorCarnet(carnet);
    if (!estudiante) return res.status(404).json({ error: 'Estudiante no encontrado' });
    const resultado = estudiante.historial.eliminarPorCodigoCurso(codigoCurso);
    if (!resultado) return res.status(404).json({ error: 'Curso no encontrado en historial' });
    this.guardar();
    res.json({ mensaje: 'Inscripción eliminada' });
  };

  obtenerHistorialOrdenado = (req: Request, res: Response) => {
    const carnet = req.params['carnet'] as string;
    const criterio = req.query['criterio'] as string;
    const estudiante = this.lista.buscarPorCarnet(carnet);
    if (!estudiante) return res.status(404).json({ error: 'Estudiante no encontrado' });
    if (criterio === 'semestre') {
      estudiante.historial.ordenarPorSemestre();
    } else {
      estudiante.historial.ordenarPorNota();
    }
    res.json(estudiante.historial.recorrerAdelante());
  };
}
