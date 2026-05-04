# UniTrack — Sistema de Gestión Universitaria

## Descripción
Sistema de gestión de estudiantes e historial de inscripciones implementado con Lista Enlazada Simple y Lista Doblemente Enlazada.

## Requisitos
- Node.js v18 o superior
- Angular CLI v17 o superior
- npm

## Instalación y ejecución

### Backend
```bash
cd backend
npm install
npx ts-node --project tsconfig.json src/app.ts
```
El servidor corre en http://localhost:8080

### Frontend
```bash
cd unitrack-frontend
npm install
ng serve
```
La aplicación corre en http://localhost:4200

## Endpoints

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | /api/estudiantes | Listar todos los estudiantes |
| GET | /api/estudiantes/:carnet | Buscar estudiante por carnet |
| POST | /api/estudiantes | Insertar nuevo estudiante |
| PUT | /api/estudiantes/:carnet | Actualizar estudiante |
| DELETE | /api/estudiantes/:carnet | Eliminar estudiante |
| POST | /api/estudiantes/insertar-en-posicion | Insertar en posición específica |
| POST | /api/estudiantes/invertir | Invertir la lista |
| GET | /api/estudiantes/:carnet/historial | Obtener historial de inscripciones |
| POST | /api/estudiantes/:carnet/historial | Agregar inscripción |
| DELETE | /api/estudiantes/:carnet/historial/:codigoCurso | Eliminar inscripción |
| GET | /api/estudiantes/:carnet/historial/ordenado | Historial ordenado |

## Estructuras de datos
- **EstudiantesLinkedList**: Lista Enlazada Simple para gestión de estudiantes
- **HistorialInscripcionesDLL**: Lista Doblemente Enlazada para historial por estudiante

## Persistencia
Los datos se guardan en `backend/data/estudiantes.json` y se reconstruyen al iniciar el servidor.