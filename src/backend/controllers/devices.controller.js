const { getDevicesService, getDeviceByIdService, updateDeviceService, updateDeviceStatusService, insertDeviceService, deleteDeviceService } = require("../services/devices.service");

const getAllDevices = async (req, res) => {
    try {
        const devices = await getDevicesService();
        res.status(200).send(devices);
    } catch (error) {
        console.error(error);
        res.status(500).send({ mensaje: "No funciono la consulta" });
    }
};

const getDeviceById = async (req, res) => {
    try {
        const { id } = req.params;
        const device = await getDeviceByIdService(id);
        res.status(200).send(device);
    } catch (error) {
        console.error(error);
        res.status(500).send({ mensaje: "No funciono la consulta " + error });
    }
};

const insertDevice = async (req, res) => {
    try {
        const { name, description, state, type } = req.body;
        const insertedId = await insertDeviceService(name, description, state, type);

        return res.status(201).json({
            message: 'Dispositivo creado',
            id: insertedId
        });
    } catch (error) {
        console.error('Error al guardar el dispositivo:', error);
        return res.status(500).json({
            error: 'Error al guardar el dispositivo'
        });
    }
};

const updateDevice = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, description, type } = req.body;

        const updatedRowsCount = await updateDeviceService(id, name, description, type);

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
};

const updateDeviceStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { state } = req.body;

        const updatedRow = await updateDeviceStatusService(id, state);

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
};

const deleteDevice = async (req, res) => {
    try {
        const { id } = req.params;
        const response = await deleteDeviceService(id);

        if (response.affectedRows === 0) {
            return res.status(404).json({ error: 'No hay ID' });
        }

        return res.status(204).end();
    } catch (error) {
        console.log(error);
        return res.status(500).json({ error: 'Error en BackEnd' });
    }
};

module.exports = {
    getAllDevices,
    getDeviceById,
    insertDevice,
    updateDevice,
    updateDeviceStatus,
    deleteDevice
};