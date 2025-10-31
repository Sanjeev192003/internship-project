const express = require('express')
const cors = require('cors')
// const mongoose = require ('mongoose')
const connectDB = require('./config/dbconnect');
const  appoinmentroute  = require('./router/Router');

const app = express()
connectDB()
app.use(cors())
app.use(express.json())
app.use('/api/point',appoinmentroute)

const port = 5000

app.listen(port ,()=> console.log(`server runing 5000 ${port} `))