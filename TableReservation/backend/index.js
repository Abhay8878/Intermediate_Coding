const express = require('express')
const cors = require('cors');


const { fetchRoutes } = require('./routes/tableRoutes');
const db = require('./db')


const app = express();

app.use(express.json())
app.use(cors())

app.use('/api', fetchRoutes)



const PORT = 5000;

app.listen(PORT, ()=>{

    console.log(`Server is Running at port: ${PORT}`)
})