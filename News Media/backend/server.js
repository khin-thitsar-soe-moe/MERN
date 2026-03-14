//import express
const express = require('express')
//create app (my web server)
const app = express()
var morgan = require('morgan')
const newsRoute = require('./routes/news')
//premission postman body data
app.use(express.json())
require('dotenv').config()
const mongoose = require("mongoose")
const mongoURL = 'mongodb+srv://media123:media123@mediapj.emeffsp.mongodb.net/?appName=mediapj';
var cors = require('cors')
//Middleware
app.use(morgan("dev"))
app.use(cors())
//create route
app.get('/', (req, res) => {
    return res.json({ message: "This is From Server" })
})
app.use('/api/news', newsRoute)
//run the server
mongoose.connect(mongoURL).then(() => {
    console.log('Database Connected Successfully');
    app.listen(process.env.PORT, () => {
        console.log("This app runs on port" + process.env.PORT);

    })
})
