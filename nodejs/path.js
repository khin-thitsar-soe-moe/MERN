const http = require('http')
const fs = require('fs')

let server = http.createServer((req,res)=>{
    let filePath;
    switch (req.url) {
        case '/':filePath = 'home.html';
        res.statusCode = 200 ;
        break;
        case '/home':res.statusCode = 302 ;
        res.setHeader("location","/") ;
        break;
        case '/about':filePath = 'about.html';
        res.statusCode = 200 ;
        break;
        case '/content':filePath = 'content.html';
        res.statusCode = 500 ;
        break;
        default:filePath='404.html';
        res.statusCode = 404 ;
        break;
    }

    res.setHeader('Content-Type',"text/html")
    fs.readFile('./view/'+filePath,(err,data)=>{
        if(err){
            console.log('There is an error');
            res.end()
        }else{
            res.write(data)
            res.end()
        }
    })
})

server.listen('3000','localhost',()=>{
    console.log('This will run on port 3000');
    
})