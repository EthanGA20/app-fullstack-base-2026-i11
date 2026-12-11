

var PORT    = 3000;

var express = require('express');
var app     = express();
//var connection   = require('./mysql-connector');


app.use(express.json()); 

app.use(express.static('/home/node/app/static/'));
var router = require("./routes/index.route")

/*
app.get('/devices/', function(req, res, next) {
    connection.query("SELECT * FROM Devices",function(error,respuesta,campos){
        if(error!=null){
            res.status(500).send({mensaje:"No funciono la consulta"})
        }else{
            res.status(200).send(respuesta);
        }

    });
    
});

app.get('/devices/:id', function(req, res, next) {
     connection.query("SELECT * FROM Devices where id= "+req.params.id,function(error,respuesta,campos){
        if(error!=null){
            res.status(500).send({mensaje:"No funciono la consulta "+error})
        }else{
            res.status(200).send(respuesta);
        }

    });
});
app.get('/algo',(req,res,next)=>{
  
    res.send("<h1>Hola mundo</h1>");
}) 
*/
/*
app.post('/cambiarEstado',(req,res,next)=>{
    if(req.body.id!=undefined){
        
        console.log(req.body.id);

        console.log(req.body.state);
        res.send({mensaje:'salio todo bien'});
    }else{
        res.status(409).send({mensaje:'No estaba el id'})
    }
})
*/
/*
app.get('/devices/:id', function(req, res, next) {
     connection.query("SELECT * FROM Devices where id= "+req.params.id,function(error,respuesta,campos){
        if(error!=null){
            res.status(500).send({mensaje:"No funciono la consulta "+error})
        }else{
            res.status(200).send(respuesta);
        }

    });
});

const updateDevice = async (id, name, description, type) => {
    const sql = 'UPDATE Devices SET name = ?, description = ?, type = ? WHERE id = ?';
    const values = [name, description, type, id];

    return new Promise((resolve, reject) => {
        connection.query(sql, values, (error, result) => {
            if (error) {
                console.error('Error al actualizar:', error);
                return reject(error);
            }

            resolve(result.affectedRows);
        });
    });
};

app.put('/devices/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const { name, description, type } = req.body;

        const updatedRowsCount = await updateDevice(id, name, description, type);

        console.log(updatedRowsCount);

        if (updatedRowsCount === 0) {
            return res.status(404).json({
                error: 'No se encontró el dispositivo'
            });
        }

        res.json({
            mensaje: 'Registro actualizado correctamente',
            affectedRows: updatedRowsCount
        });

    } catch (error) {
        console.error('Error backend:', error);

        return res.status(500).json({
            error: 'Error backend'
        });
    }
});

const updateStatusDevice = async (id, state) => {
    const sql = 'UPDATE Devices SET state = ? WHERE id = ?';
    const values = [state, id];

    return new Promise((resolve, reject) => {
        connection.query(sql, values, (error, result) => {
            if (error) {
                console.error('Error al actualizar:', error);
                return reject(error);
            }

            resolve(result.affectedRows);
        });
    });
};

app.patch('/updateStatusDevice/:id', async (req, res)=>{
  try {
    const { id } = req.params;
    const {state} = req.body;

    const updatedRow = await updateStatusDevice(id, state);

    if (updatedRow === 0) {
            return res.status(404).json({
                error: 'No se encontró el dispositivo'
            });
        }

        res.json({
            mensaje: 'Estado actualizado correctamente',
            affectedRow: updatedRow
        });

    } catch (error) {
        console.error('Error actualizar:', error);

        return res.status(500).json({
            error: 'Error backend'
        });
    }
});

const insertNewDevice = async (name, description, state, type) => {
    // Ejemplo INSERT INTO `Devices` (`name`, `description`, `state`, `type`) VALUES ('Persiana 4', 'Persiana prueba', 0, 1)
    const sql = 'INSERT INTO Devices (name, description, state, type) VALUES (?, ?, ?, ?)';
    const values = [name, description, state, type];

    connection.query(sql, values, (error) => {
        if(error) {
            console.log(error)
        }
    })
}

app.post('/devices', async (req, res) => {
    const {name, description, state, type} = req.body
    const data = await insertNewDevice(name, description, state, type);
    console.log(data);
    if(data != null){
        res.status(500).json({ error: 'Error al guardar el dispositivo' });
    } else {
        return res.status(201).json(
            {
                message: 'Dispositivo creado'
            }
        )
    }
})

const deleteDevice = async (id) => {
    const sql = 'DELETE FROM Devices WHERE id = ?';
    const value = [id];

   return new Promise((resolve, reject) => {
        connection.query(sql, value, (error, result) => {
            if (error) {
                return reject(error);
            }

            resolve(result);
        });
    });
}

app.delete('/devices/:id', async (req, res) => {
    try{
        const {id} = req.params;

        const response = await deleteDevice(id);

        if(response.affectedRows === 0){
        res.status(404).json({ error: 'No hay ID' });
    }
    return res.status(204).end();

    } catch (error){
        console.log(error);
        res.status(500).json({ error: 'Error en BackEnd' });
    }
})
*/

app.use("/", router());

app.listen(PORT, function(req, res) {
    console.log(`NodeJS API running correctly on PORT ${PORT} -- website: http://localhost:8000`);
});

//=======[ End of file ]=======================================================
