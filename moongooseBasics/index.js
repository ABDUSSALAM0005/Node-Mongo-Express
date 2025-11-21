const mongoose = require('mongoose');

mongoose.connect('mongodb://127.0.0.1:27017/gamesApp')
  .then(() => console.log("✅ MongoDB connection successful!"))
  .catch(err => console.error("❌ MongoDB connection failed:", err));
  



  const gameSchema = new mongoose.Schema({
    title: String,
    year: Number,
    score: Number,
    rating: String
  });

  const Game = mongoose.model('Game', gameSchema);
  const gow = new Game({
    title:'Gow',
    year: 2018,
    score: 10,
    rating: '18+'
  })

  Game.insertMany([
    {
      title: 'Elden Ring',
      year: 2022,
      score: 10,
      rating: '14+'
    },
    {
      title: 'Ghost of Tsushima',
      year: 2020,
      score: 9.9,
      rating: '18+'
    },
    {
      title: 'Spiderman',
      year: 2018,
      score: 9.8,
      rating: '14+'
    },
    {
      title: 'Sekiro',
      year: 2019,
      score: 9.7,
      rating: '14+'
    },
    {
      title: 'Dark Souls',
      year: 2022,
      score: 9.6,
      rating: '14+'
    }
  ])


