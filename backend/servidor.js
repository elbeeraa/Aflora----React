
//Importamos la conexion a la bbdd, express y cors
const db = require('./database');
const express = require('express');
const cors = require('cors');
//Creo la aplicacion 
const app = express();
const PORT = 3000;

//Para poder usar json que los transforma en objeto
app.use(express.json());
// Permitimos la comunicación con nuestro frontend
app.use(cors({
    origin: 'http://localhost:5173'
}));


//CONSULTAR LA BASE DE DATOS
//utilizo async/await pporque hacer consultas a la base de datos puede tardar
app.get('/usuarios', async (req, res) => {
    try {
        const [usuarios] = await db.query(
            'SELECT id, username, email, rol, dinero, xp, fecha_creacion FROM usuarios'
        );
        res.json(usuarios);

    } catch (error) {
        console.error(error);

        res.status(500).json({
            error: 'Error al consultar los usuarios'
        });
    }
});

//Con dos puntos recibimos un dato que podemos obtener a través de la request
app.get('/usuarios/:id', async (req,res) => {
    const usuario_id = parseInt(req.params.id);
        try {
            const [usuario] = await db.query(
                'SELECT * FROM usuarios WHERE id = ?', [usuario_id]
            );
            res.json(usuario);

        } catch (error) {
            console.error(error);

            res.status(500).json({
                error: 'No existe ese usuario'
            });
        }
});

// Arrancar el servidor
app.listen(PORT, () => {
    console.log(`Servidor funcionando en http://localhost:${PORT}`);
});