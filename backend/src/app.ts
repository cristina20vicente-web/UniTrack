import express from 'express';

const app = express();
const PORT = 3000;

app.use(express.json());

// Endpoint de prueba
app.get('/api/test', (req, res) => {
  res.json({ mensaje: 'Backend funcionando!' });
});

app.listen(PORT, () => {
  console.log(`✅ Servidor corriendo en http://localhost:${PORT}`);
});