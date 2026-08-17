const express = require('express');
const cors = require('cors');
const db = require('./db');

const app = express();

app.use(cors());
app.use(express.json());

app.post('/registro', (req, res) => {
    const { correo, nombre, contrasena } = req.body;

    if (!correo || !nombre || !contrasena) {
        res.status(400).json({ error: 'Todos los campos son obligatorios.' });
        return;
    }

    const sql = 'insert into usuario (correo, nombre, contrasena) values (?, ?, ?)';

    db.query(sql, [correo, nombre, contrasena], (err, resultado) => {
        if (err) {
            console.error('Error en base de datos:', err);
            return res.status(500).json({ error: "error al guardar en la base de datos" });
        }
        res.json({ mensaje: "¡Usuario registrado!"})
    });
});

app.post('/login', (req, res) => {
    const {correo, contrasena} = req.body

    if (!correo || !contrasena) {
        return res.status(400).json({ mensaje: 'Por favor, todos los campos son importantes.'})
    }

    const sql = 'select nombre from usuario where correo = ? AND contrasena = ?'

    db.query(sql, [correo, contrasena], (err, resultado) => {
        if (err) {
            console.error('Error en base de datos', err);
            return res.status(500).json({Error: 'Error en el servidor'})
        }
        if (resultado.length === 0) {
            return res.status(401).json({Error: 'Correo o contraseña incorrecta'})
        }
        res.json({ mensaje: 'Inicio de sesion correcto', usuario: resultado[0] })
    });
});

app.get('/usuarios', (req, res) => {
    const sql = 'select * from usuario';

    db.query(sql, (err, resultado) => {
        if (err) {
            console.error('Error en base de datos', err);
            return res.status(500).json({ error: 'Error al consultar en la base de datos' });
        }
        res.json(resultado)
    })
})

app.put('/cambiar/:id', (req, res) => {

    const { id } = req.params;

    const { correo, nombre, contrasena } = req.body

    const sql = 'update usuario set correo = ?, nombre = ?, contrasena = ? where id_usuario = ?'

    db.query(sql, [correo, nombre, contrasena, id], (err, resultado) => {
        if (err) {
            console.error('base de datos error:', err);
            return res.status(500).json({ error: 'error en base de datos: ' })
        }
        res.json({ mensaje: 'cambio exitoso' });
    })
})

app.delete('/delete/:id', (req, res) => {
    const { id } = req.params;

    const sql = 'delete from usuario where id_usuario = ?'

    db.query(sql, [id], (err, resultado) => {
        if (err) {
            console.error('Error de base de datos', err)
            return res.status(500).json({ error: 'error en base de datos: ' })
        }
        res.json({ mensaje: 'eliminado exitosamente' })
    })
})

app.listen(3000, () => {
    console.log("servidor backend corriendo en http://localhost:3000");
});