import express from 'express';
import cors from 'cors';
import { crearRutasEstudiantes } from './routes/estudiantesRoutes';
import { EstudiantesLinkedList } from './EstudiantesLinkedList';
import { cargarDatos } from './persistencia';

const app = express();
const PORT = 8080;

app.use(cors());
app.use(express.json());

const lista = new EstudiantesLinkedList();
cargarDatos(lista);

app.use('/api/estudiantes', crearRutasEstudiantes(lista));

app.get('/api/test', (req, res) => {
  res.json({ mensaje: 'Backend funcionando!' });
});

app.listen(PORT, () => {
  console.log(`✅ Servidor corriendo en http://localhost:${PORT}`);
});

export default app;