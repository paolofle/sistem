const express = require('express');
const cors = require('cors');
const { Pool } = require('pg');

const app = express();

app.use(cors());
app.use(express.json());

const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'elecciones_db',
  password: 'Virtual2024',
  port: 5432,
});

app.get('/', (req, res) => {
  res.send('Servidor funcionando');
});

app.get('/candidatos', async (req, res) => {

  try {

    const resultado = await pool.query(
      'SELECT * FROM candidatos ORDER BY id DESC'
    );

    res.json(resultado.rows);

  } catch (error) {

    console.log(error);
  }
});

app.post('/candidatos', async (req, res) => {

  try {

    const {
      nombre,
      partido,
      eleccion,
      estado
    } = req.body;

    await pool.query(
      `INSERT INTO candidatos
      (nombre, partido, eleccion, estado)
      VALUES ($1, $2, $3, $4)`,
      [nombre, partido, eleccion, estado]
    );

    res.json({
      mensaje: 'Candidato registrado'
    });

  } catch (error) {

    console.log(error);
  }
});

app.delete('/candidatos/:id', async (req, res) => {

  try {

    const { id } = req.params;

    await pool.query(
      'DELETE FROM candidatos WHERE id = $1',
      [id]
    );

    res.json({
      mensaje: 'Candidato eliminado'
    });

  } catch (error) {

    console.log(error);
  }
});

app.listen(3000, () => {
  console.log('Servidor corriendo en puerto 3000');
});