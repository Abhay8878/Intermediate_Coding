const tables = require('../models/db')
const db = require('../db')

const fetchTables = (req,res) => {

    const data = req.body;

   const sql = "Select * FROM tables WHERE tableType = ?"

  
   db.query(sql, [data.table], (err,result) => {

    if(err) return res.status(500).json(err);
    console.log(result);
    return res.json({data:result})
   });
}
module.exports = {fetchTables}