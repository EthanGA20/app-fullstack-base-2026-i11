var {Router} = require('express');
var devices = require("./devices.route")
const router = Router();
/*
export default () => {
	devices(router);

	return router;
};
*/
module.exports = () => {
	devices(router);

	return router;
};
