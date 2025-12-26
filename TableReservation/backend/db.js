const mysql = require("mysql2");

const db = mysql.createConnection({

    host: "localhost",
    user: "root",
    password: "Abhay@1234",
    database: "table_reservation"
});

db.connect((err) => {

    if(err) console.log(err);
    else console.log("MySql Connected")
})

module.exports = db