import { Request, Response } from 'express';
import { EstudiantesLinkedList } from '../EstudiantesLinkedList';

export class EstudiantesController {
  private lista: EstudiantesLinkedList;
  private guardar: () => void;

  constructor(lista: EstudiantesLinkedList, guardar: () => void) {
    this.lista = lista;
    this.guardar = guardar;
  }

  listarTodos = (req: Request, res: Response) => {
    res.json(this.lista.listarTodos());
  };

  buscarPorCarnet = (req: Request, res: Response) => {
    const carnet = req.params['carnet'] as string;
    const estudiante = this.lista.buscarPorCarnet(carnet);
    if (!estudiante) return res.status(404).json({ error: 'Estudiante no encontrado' });
    res.json(estudiante);
  };

  insertar = (req: Request, res: Response) => {
    const { carnet, nombre, email } = req.body;
    if (!carnet || !nombre || !email) return res.status(400).json({ error: 'Faltan datos requeridos' });
    if (this.lista.buscarPorCarnet(carnet)) return res.status(409).json({ error: 'El carnet ya existe' });
    this.lista.insertarAlFinal(carnet, nombre, email);
    this.guardar();
    res.status(201).json({ mensaje: 'Estudiante insertado' });
  };

  actualizar = (req: Request, res: Response) => {
    const carnet = req.params['carnet'] as string;
    const { nombre, email } = req.body;
    if (!nombre || !email) return res.status(400).json({ error: 'Faltan datos requeridos' });
    const estudiante = this.lista.buscarPorCarnet(carnet);
    if (!estudiante) return res.status(404).json({ error: 'Estudiante no encontrado' });
    estudiante.nombre = nombre;
    estudiante.email = email;
    this.guardar();
    res.json({ mensaje: 'Estudiante actualizado', estudiante });
  };

  eliminar = (req: Request, res: Response) => {
    const carnet = req.params['carnet'] as string;
    const resultado = this.lista.eliminarPorCarnet(carnet);
    if (!resultado) return res.status(404).json({ error: 'Estudiante no encontrado' });
    this.guardar();
    res.json({ mensaje: 'Estudiante eliminado' });
  };

  insertarEnPosicion = (req: Request, res: Response) => {
    const { carnet, nombre, email, posicion } = req.body;
    if (!carnet || !nombre || !email || posicion === undefined) return res.status(400).json({ error: 'Faltan datos requeridos' });
    if (this.lista.buscarPorCarnet(carnet)) return res.status(409).json({ error: 'El carnet ya existe' });
    const resultado = this.lista.insertarEnPosicion(carnet, nombre, email, posicion);
    if (!resultado) return res.status(400).json({ error: 'Posición inválida' });
    this.guardar();
    res.status(201).json({ mensaje: 'Estudiante insertado en posición' });
  };

  invertir = (req: Request, res: Response) => {
    this.lista.invertir();
    this.guardar();
    res.json({ mensaje: 'Lista invertida' });
  };
}
