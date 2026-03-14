const http = require('http')
const fs = require('fs')

let server = http.createServer((req,res)=>{
    res.setHeader('Content-Type',"text/Html");
    fs.readFile('./view/home.html',(err , data)=>{
        if(err){
            console.log('File reading is not work');
            res.end()
        }else{
            res.write(data)
            res.end()
        }
    })
})

server.listen('3000','localhost',()=>{
    console.log('This file will run on port 3000');
    
})