const express = require('express'); 
const app = express()

// app.use((req, res) => {
//     console.log('we got a new request')
//     res.send("Hello we got ur request,This is a respond")
// })

app.get('/', (req,res) => {
    res.send('Welcome to the Souls community')
})

app.get('/r/:subreddit', (req,res) => {
    const { subreddit } = req.params;
    res.send(`<h1> Browsing the ${subreddit} subreddit`)
})

app.get('/dark', (req,res) => {
    res.send("Hand it over,that thing, your dark soul")
})

app.get('/elden', (req,res) => {
    res.send("A tarnished can never become a god not even u")
})

app.get('/hunter', (req,res) => {
    res.send("Just go out kill a few beast,youll get used to it")
})

app.get('/search', (req,res) => {
    const { q } = req.query;
    if(!q) {
        res.send("Nothinf found if not searched")
    }
    res.send(`<h1>Search results for ${q}</h1>`)
})

// app.get('*', (req,res) => {
//     res.send(`That game does not exist`)
// })

app.listen(3000, () => { 
    console.log("Listening on port 3000")
})