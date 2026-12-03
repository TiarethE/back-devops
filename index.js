const express = require('express');
const app = express();

const PORT = process.env.PORT || 3000;

// Endpoint 1 
app.get('/', (req, res) => {
  res.json({
    mensaje: 'Backend de prueba corriendo correctamente',
    curso: 'Infraestructura y Cómputo en la Nube',
    hora_servidor: new Date().toISOString()
  });
});

// Endpoint
app.get('/api/saludo/:nombre', (req, res) => {
  const { nombre } = req.params;
  res.json({
    mensaje: `Hola, ${nombre}! Esta API se encuentra corriendo correctamente.`,
  });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Servidor escuchando en el puerto ${PORT}`);
});
