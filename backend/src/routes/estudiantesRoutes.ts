import { Router } from 'express';
import { EstudiantesController } from '../controllers/estudiantesController';
import { HistorialController } from '../controllers/historialController';
import { EstudiantesLinkedList } from '../EstudiantesLinkedList';
import { guardarDatos } from '../persistencia';

export function crearRutasEstudiantes(lista: EstudiantesLinkedList) {
  const router = Router();
  const controller = new EstudiantesController(lista, () => guardarDatos(lista));
  const historialController = new HistorialController(lista, () => guardarDatos(lista));

  // Rutas de estudiantes
  router.get('/', controller.listarTodos);
  router.get('/:carnet', controller.buscarPorCarnet);
  router.post('/', controller.insertar);
  router.put('/:carnet', controller.actualizar);
  router.delete('/:carnet', controller.eliminar);
  router.post('/insertar-en-posicion', controller.insertarEnPosicion);
  router.post('/invertir', controller.invertir);

  // Rutas de historial
  router.get('/:carnet/historial', historialController.obtenerHistorial);
  router.post('/:carnet/historial', historialController.agregarInscripcion);
  router.delete('/:carnet/historial/:codigoCurso', historialController.eliminarInscripcion);
  router.get('/:carnet/historial/ordenado', historialController.obtenerHistorialOrdenado);

  return router;
}
