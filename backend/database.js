//Con esta herramienta que me he instalado, puede leer el archivo .env
require('dotenv').config();

//Importa la herramienta mysql2 que me habia instalado
const mysql = require('mysql2/promise');

//Crea un conjunto de conexiones reutilizables con la base de datos
//Lee los datos que tengo en .env
const db = mysql.createPool({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
});
//Permite utilizar esta conexion en otros archivos
module.exports = db;