const http = require('http')

let server = http.createServer((req,res)=>{
    res.write('This will appear on Screen');
    res.end()
})

server.listen('2000','localhost',()=>{
    console.log('This server will run on port 2000');
    
})