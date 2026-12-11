

var PORT    = 3000;

var express = require('express');
var app     = express();
//var connection   = require('./mysql-connector');


app.use(express.json()); 

app.use(express.static('/home/node/app/static/'));
var router = require("./routes/index.route")

app.use("/", router());

app.listen(PORT, function(req, res) {
    console.log(`NodeJS API running correctly on PORT ${PORT} -- website: http://localhost:8000`);
});

//=======[ End of file ]=======================================================
