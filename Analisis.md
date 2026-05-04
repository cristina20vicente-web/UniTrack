# Documento de Análisis — UniTrack Fase 1

## 1. Diagrama de Clases

### Nodo (Lista Enlazada Simple)
+---------------------------+
|          Nodo             |
+---------------------------+
| + carnet: string          |
| + nombre: string          |
| + email: string           |
| + historial: HistorialDLL |
| + siguiente: Nodo | null  |
+---------------------------+
### EstudiantesLinkedList
+------------------------------------------+
|         EstudiantesLinkedList            |
+------------------------------------------+
| - cabeza: Nodo | null                    |
| - tamanio: number                        |
+------------------------------------------+
| + insertarAlInicio(...)                  |
| + insertarAlFinal(...)                   |
| + insertarEnPosicion(..., indice)        |
| + eliminarPorCarnet(carnet)              |
| + buscarPorCarnet(carnet)                |
| + listarTodos()                          |
| + obtenerTamanio()                       |
| + invertir()                             |
+------------------------------------------+
### NodoDLL
+------------------------------+
|           NodoDLL            |
+------------------------------+
| + inscripcion: Inscripcion   |
| + anterior: NodoDLL | null   |
| + siguiente: NodoDLL | null  |
+------------------------------+
### HistorialInscripcionesDLL
+-------------------------------------------+
|       HistorialInscripcionesDLL           |
+-------------------------------------------+
| - cabeza: NodoDLL | null                  |
| - cola: NodoDLL | null                    |
| - tamanio: number                         |
+-------------------------------------------+
| + insertarAlInicio(inscripcion)           |
| + insertarAlFinal(inscripcion)            |
| + eliminarPorCodigoCurso(codigo)          |
| + buscarPorCurso(codigo)                  |
| + buscarPorSemestre(semestre)             |
| + recorrerAdelante()                      |
| + recorrerAtras()                         |
| + ordenarPorNota()                        |
| + ordenarPorSemestre()                    |
+-------------------------------------------+
### Relaciones
- Nodo contiene una instancia de HistorialInscripcionesDLL
- EstudiantesLinkedList contiene Nodos
- HistorialInscripcionesDLL contiene NodoDLL
- NodoDLL contiene una Inscripcion

---

## 2. Análisis de Complejidad Big-O

### EstudiantesLinkedList

| Operación | Complejidad | Justificación |
|-----------|-------------|---------------|
| insertarAlInicio | O(1) | Solo se modifica la cabeza |
| insertarAlFinal | O(n) | Recorre toda la lista hasta el final |
| insertarEnPosicion | O(n) | Recorre hasta la posición indicada |
| eliminarPorCarnet | O(n) | Búsqueda lineal hasta encontrar el carnet |
| buscarPorCarnet | O(n) | Búsqueda lineal recorriendo la lista |
| listarTodos | O(n) | Recorre todos los nodos |
| obtenerTamanio | O(1) | Retorna el contador directamente |
| invertir | O(n) | Recorre todos los nodos una vez |

### HistorialInscripcionesDLL

| Operación | Complejidad | Justificación |
|-----------|-------------|---------------|
| insertarAlInicio | O(1) | Solo se modifica cabeza y punteros |
| insertarAlFinal | O(1) | Se tiene referencia directa a la cola |
| eliminarPorCodigoCurso | O(n) | Búsqueda lineal hasta encontrar el código |
| buscarPorCurso | O(n) | Búsqueda lineal |
| buscarPorSemestre | O(n) | Recorre toda la lista |
| recorrerAdelante | O(n) | Recorre todos los nodos |
| recorrerAtras | O(n) | Recorre todos los nodos desde la cola |
| ordenarPorNota | O(n²) | Bubble sort sobre la lista |
| ordenarPorSemestre | O(n²) | Bubble sort sobre la lista |

---

## 3. Decisión de Persistencia

### Opción elegida: Archivo JSON

Se eligió persistencia en archivo JSON por las siguientes razones:

**Ventajas:**
- Simplicidad de implementación — no requiere instalar ni configurar una base de datos
- Legibilidad — el archivo es fácilmente inspeccionable para depuración
- Portabilidad — el proyecto funciona sin dependencias externas de base de datos
- Suficiente para el alcance académico del proyecto

**Desventajas:**
- No es adecuado para concurrencia — múltiples escrituras simultáneas pueden corromper el archivo
- Escalabilidad limitada — con miles de registros el rendimiento degradaría
- Sin transacciones ni rollback en caso de error

**Conclusión:** Para un proyecto académico con volumen de datos pequeño, JSON es la opción más práctica y directa. En un entorno de producción se recomendaría una base de datos relacional como PostgreSQL o una NoSQL como MongoDB.