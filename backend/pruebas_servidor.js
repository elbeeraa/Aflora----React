
//Importo de esta manera el express y cors
const express = require('express');
const cors = require('cors');
//Creo la aplicacion 
const app = express();
const PORT = 3000;

//Para poder usar json que los transforma en objeto
app.use(express.json());

const usuarios = [
        {
            id:1,
            nombre: "Juan"
        },
        { 
            id:2,
            nombre: "Sara"
        }
    ];

// Permitimos la comunicación con nuestro frontend
app.use(cors({
    origin: 'http://localhost:5173'
}));

// RUTAS DE PRUEBA
app.get('/', (request, response) => {
    response.send('Hola');
});

//Peticion get que pide los usuarios
app.get('/usuarios', (req,res) => {
    res.json(usuarios);
});

//Prueba de peticion post
app.post('/usuarios', (req,res) => {
    const nuevoUsuario = {
        ...req.body,
        id: usuarios.length + 1
    }
    usuarios.push(nuevoUsuario);
});

//Con dos puntos recibimos un dato que podemos obtener a través de la request
app.get('/usuarios/:id', (req,res) => {
    const usuario_id = parseInt(req.params.id);
    const usuario = usuarios.find(usuario => usuario.id === usuario_id);
    res.json(usuario);
});

app.put('/usuarios/:id', (req,res)=> {
    const usuario_id = parseInt(req.params.id);
    const usuarioIndex = usuarios.findIndex(usuario => usuario.id === usuario_id);
    if(usuarioIndex === -1){
      return  res.status(404).json({error: "Usuario no encontrado"});
    }
    
    usuarios[usuarioIndex] = {
        ...usuarios[usuarioIndex],
        ...req.body
    }

    res.json(usuarios[usuarioIndex]);
});

app.delete("/usuarios/:id", (req, res)=>{
    const usuario_id = parseInt(req.params.id);
    const usuarioIndex = usuarios.findIndex(usuario => usuario.id === usuario_id); 
    if(usuarioIndex === -1){
      return  res.status(404).json({error: "Usuario no encontrado"});
    }

    usuarios.splice(usuarioIndex, 1);
    
});

// Arrancar el servidor
app.listen(PORT, () => {
    console.log(`Servidor funcionando en http://localhost:${PORT}`);
});