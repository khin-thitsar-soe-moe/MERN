const express = require ('express')
const app = express()

const ejs = require('ejs');
app.set('views','./views')
app.set('view engine' , "ejs")
app.use(express.static('public'))

const mongoose = require('mongoose')
const Blog = require('./models/schema')
let dbUrl = 'mongodb+srv://lthitsar04:DaIfzS29VEfIJ4RP@cluster0.uyfeepx.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0'

mongoose.connect(dbUrl).then(()=>{
    console.log('DB connected');
    app.listen(2000)   
}).catch(e=>{
    console.log(e);
    
})

app.get('/',(req,res)=>{
    res.render('home')
})