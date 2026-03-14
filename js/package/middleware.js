const express = require('express')

const app = express()

app.use((req,res,next)=>{
    console.log('This page is running');
    next()
    
})

app.use((req,res,next)=>{
    console.log('This page is second');
    next()
    
})

app.get('/', (req,res) =>{
    console.log('Baby This is what you came for');
    
})
app.listen(3000 ,()=>{
    console.log('This is running on port 300');
    
});