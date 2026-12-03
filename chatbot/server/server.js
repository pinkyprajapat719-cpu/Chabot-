const express = require('express');
require('dotenv').config();
const  cors = require('cors');
const { ConfigDb } = require('./app/Db/Config');
const { ChatRoutes } = require('./app/Routes/ChatRoutes');

const app = express();

app.use(express.json());
app.use(cors());

app.get('/' ,(req, res) =>{
    res.send("server starting....")
})

app.use('/api', ChatRoutes);



ConfigDb();


let PORT = process.env.PORT || 4000;

app.listen(PORT, () =>{
    console.log(`server runing  http://localhost:${PORT}`);

})