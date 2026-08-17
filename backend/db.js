const mysql = require('mysql2');

const conexion = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'root',
    database: "db_ServiTech"
});

conexion.connect((err) => {
    if (err) {
        console.log('Error al conectar con la base de datos:', err);
        return;
    }
    console.log('La base de datos se conecto con exito');
});

module.exports = conexion;