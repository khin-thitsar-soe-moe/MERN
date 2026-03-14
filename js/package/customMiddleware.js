const express = require('express');
const { functions } = require('lodash');

const app = express()

var morgan = require('morgan')

// app.use((req,res)=>{
//     console.log(morgan('hello'));
    
// })

let middlewareFun = (data)=>{
    return(req,res ,next)=>{
        if(data = "hello"){
            console.log(`${req.method} / ${req.originalUrl}`);
            
        }
        next();
    }
}

app.use(middlewareFun('hello'));
app.use((req,res)=>{
    console.log('Terminate');
    
})


app.listen(3000 ,()=>{
    console.log('This is running on port 300');
    
});