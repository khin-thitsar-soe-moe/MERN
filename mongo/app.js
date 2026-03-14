//mongodb+srv:lthitsar04:DaIfzS29VEfIJ4RP@cluster0.uyfeepx.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0

// const express = require ('express')
// const app = express()

// const mongoose = require('mongoose')
// const Post = require('./Models/schema')

// let dbUrl = 'mongodb+srv:lthitsar04:DaIfzS29VEfIJ4RP@cluster0.uyfeepx.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0'
// mongoose.connect(dbUrl).then(()=>{
//     console.log('Db connected');
//     app.listen(3000)
    
// }).catch(e=>{
//     console.error(e);
    
// })



// Import modules
const express = require('express');
const mongoose = require('mongoose');
const Post = require('./Models/schema'); // Ensure this file exists and exports a Mongoose model
const expressLayouts = require('express-ejs-layouts');

const app = express();

// Set view engine and layout
app.set('view engine', 'ejs');
app.set('views', './views');
app.use(expressLayouts);
app.use(express.urlencoded({extended:true}))
// ✅ Correct layout path — relative to /views folder (NO leading slash)
app.set('layout', 'layout/default.ejs');

// Serve static files
app.use(express.static('public'));


// MongoDB connection string
const dbUrl = 'mongodb+srv://lthitsar04:DaIfzS29VEfIJ4RP@cluster0.uyfeepx.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0';

//Connect to MongoDB
mongoose.connect(dbUrl)
  .then(() => {
    console.log('✅ DB connected');
    
    // Start server
    app.listen(3000, () => {
      console.log('🚀 Server is running at http://localhost:3000');
    });
  })
  .catch((e) => {
    console.error('❌ DB connection failed:', e);
  });

//Add a test route
app.get('/', (req, res) => {
  res.send('Hello! The server is running.');
});

// app.get('/data/send' , async(req,res)=>{

//     let post = new Post({
//         title : 'Note Book' ,
//         description : ' Note Book Lorem ipsum dolor sit amet consectetur adipisicing elit. Illum officiis, natus amet praesentium facilis eligendi repellendus laborum minima dolorum ea quis pariatur error excepturi, cupiditate eius, quos nostrum consequuntur rem?',
//         message : 'Note Book is .....'

//     })

//     await post.save();
//     res.send('post created')
// })

// app.get('/data/get' , async(req,res)=>{
//     let info = await Post.find().sort({createdAt : -1});
//     console.log(info);
    
// })

// app.get('/data/detail' , async(req,res)=>{
//     let info_detail = await Post.findById('683766c315f3a9350e5af869');
//     console.log(info_detail.name);
//     console.log(info_detail);
// })

// app.get('/data/update', async(req,res)=>{
//     const updateInfo = {
//         name : 'Aung Aung' ,
//         age : 24,
//         email : 'aungaung@gmail.com'
//     }

//     let info = await Post.findByIdAndUpdate('683764e16cdb13771bf020ee' , updateInfo)
//     res.send('Updated successfully')
// })

// app.get('/data/delete',async(req , res)=>{
//     let data = await Post.findByIdAndDelete('683766c315f3a9350e5af869')
//     res.send('Deleted Successfully')
// })

app.get('/home',async(req,res)=>{
    let posts = await Post.find().sort({createdAt:-1})
    // console.log("posts",posts)
    res.render('home' , {posts})
})

app.get('/create', async (req, res) => {
    res.render('create')
});

app.post('/post/data', async (req, res) => {
    let{ title , description , message} = req.body
    let post = new Post({title , description , message})
    await post.save();
    res.redirect('/home')
});

app.get('/post/delete/:id' , async (req,res) => {
    let id = req.params.id
    await Post.findByIdAndDelete(id)
    res.redirect('/home')
})

app.get('/post/details/:id' , async(req,res)=>{
    let id = req.params.id
    let post = await Post.findById(id)
    res.render('details' , {post})
})

app.get('/post/update/:id' , async(req,res)=>{
    let id = req.params.id
    let post = await Post.findById(id)
    res.render('update' , {post})
})

app.post('/post/update/:id' , async(req,res)=>{
    let id = req.params.id;
    let{title , description , message} = req.body;
    await Post.findByIdAndUpdate(id,{title , description , message})
    res.redirect('/home');
})






