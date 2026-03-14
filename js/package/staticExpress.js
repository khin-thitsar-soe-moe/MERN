const express = require('express')

const app = express()

app.set('views' , 'view')
app.set('view engine' , 'ejs')
app.use (express.static('public'))

app.get('/', (req, res) => {

    const data =[
      {book : 'Juu',
       tile : 'totoyo',
       page : 50
      },
      {book : 'muu',
       tile : 'boss baby',
       page : 30
      },
      {book : 'suu',
       tile : 'lala land',
       page : 50
      },
      {book : 'yuu',
       tile :'superman',
       page : 50
      },
      
    ]
  res.render('home', {data , title:'home' });
});

app.get('/home', (req, res) => {
  
  res.redirect('/');
});

app.get('/about', (req, res) => {
  
  res.render('about',{message : "This is message form server" , title:'about'});
});

app.get('/about us', (req, res) => {
  
  res.redirect('about');
});

app.get('/contact', (req, res) => {
  let info = {
    name : 'Aung Aung',
    age : 24 ,
    height : '5.6'
  }
  res.render('contact',{info , title:'contact' });
});

app.use((req, res) => {
  res.render('404Page', {title:'404'});
});


app.listen(3000 ,()=>{
    console.log('This is running on port 300');
    
});