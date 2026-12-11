var {Router} = require('express');

const {getAllDevices, getDeviceById, insertDevice, updateDeviceStatus, updateDevice, deleteDevice} = require("../controllers/devices.controller");

/*
export default (router) => {
    router.get("/devices", getAllDevices);
}*/

module.exports = (router) => {
    router.get("/devices", getAllDevices);
    router.get("/devices/:id", getDeviceById);
    router.post("/devices", insertDevice);
    router.put("/devices/:id", updateDevice);
    router.patch("/updateStatusDevice/:id", updateDeviceStatus);
    router.delete("/devices/:id", deleteDevice);
}