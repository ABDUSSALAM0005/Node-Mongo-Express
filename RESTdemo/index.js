const express = require('express');
const app = express();
const path = require('path');
const { v4: uuid } = require('uuid')
uuid();
const methodOverride = require('method-override');

app.use(express.urlencoded ({ extended: true }))
app.use(express.json() )
app.use(methodOverride('_method'))
app.set('view engine', 'ejs')
app.set('views', path.join(__dirname, '/views'))

let comments = [
    {
        id:uuid(),
        username:'Usain',
        comment:'pls delete your account'
    },
    {   id:uuid(),
        username:'Aisha',
        comment:'lol that is so funny'
    },
    {   id:uuid(),
        username:'Todd',
        comment:'The same day i went for vacation'
    },
    {   id:uuid(),
        username:'Samuel',
        comment:'If i agree make i bend'
    }
]  

app.get('/comments', (req,res) => {
    res.render("comments/index", { comments })
})

app.get('/comments/new',(req,res) => {
    res.render('comments/new')
})
 
app.post('/comments',(req,res) => {
    const { username, comment } = req.body;
    comments.push({ username, comment, id:uuid() })
    res.redirect('/comments');
})

app.get('/comments/:id', (req, res) => {
    const { id } = req.params;
    const comment = comments.find(c => c.id === id);
    res.render('comments/show', { comment }); 
})   
 
app.patch('/comments/:id', (req,res) => {
    const { id } = req.params;    
    const newCommentText = req.body.comment;  
    const foundComment = comments.find(c => c.id === id);
    foundComment.comment = newCommentText;
    res.redirect ('/comments')
})

app.delete('/comments/:id', (req,res) => {
    const { id } = req.params;
    comments = comments.filter(c => c.id !== id);
    res.redirect('/comments')
})

app.get('/comments/:id/edit', (req,res) => {
    const { id } = req.params; 
    const comment = comments.find(c => c.id === id);
    res.render('comments/edit', { comment })
})


// app.post('/tacos', (req,res) => {
//     console.log(req.body)
//     const {name, age} = req.body;
//     res.send(`Your name is ${name} and you are ${age} years old`)
// })

app.listen(3000, () => {
    console.log('Listening on port 300')
})
