const connection = require('../mysql-connector');

const getDevicesService = () => {
    return new Promise((resolve, reject) => {
        connection.query("SELECT * FROM Devices", (error, respuesta, campos) => {
            if (error) {
                return reject(error);
            }
            resolve(respuesta);
        });
    });
};

const getDeviceByIdService = (id) => {
    return new Promise((resolve, reject) => {
        connection.query("SELECT * FROM Devices WHERE id = ?", [id], (error, respuesta, campos) => {
            if (error) {
                return reject(error);
            }
            resolve(respuesta);
        });
    });
};

const insertDeviceService = (name, description, state, type) => {
    const sql = 'INSERT INTO Devices (name, description, state, type) VALUES (?, ?, ?, ?)';
    const values = [name, description, state, type];

    return new Promise((resolve, reject) => {
        connection.query(sql, values, (error, result) => {
            if (error) {
                console.error('Error al insertar:', error);
                return reject(error);
            }
            resolve(result.insertId);
        });
    });
};

const updateDeviceStatusService = (id, state) => {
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

 const updateDeviceService = async (id, name, description, type) => {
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

const deleteDeviceService = (id) => {
    const sql = 'DELETE FROM Devices WHERE id = ?';
    const values = [id];

    return new Promise((resolve, reject) => {
        connection.query(sql, values, (error, result) => {
            if (error) {
                return reject(error);
            }
            resolve(result);
        });
    });
};

module.exports = {
    getDevicesService,
    getDeviceByIdService,
    insertDeviceService,
    updateDeviceStatusService,
    updateDeviceService,
    deleteDeviceService
};