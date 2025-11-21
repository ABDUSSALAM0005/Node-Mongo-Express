const mongoose = require('mongoose');

mongoose.connect('mongodb://127.0.0.1:27017/personDB')
  .then(() => console.log("✅ MongoDB connection successful!"))
  .catch(err => console.error("❌ MongoDB connection failed:", err));
  
  
  const personSchema = new  mongoose.Schema({
    first: 'String',
    last: 'String'
  })

  personSchema.virtual('fullname').get(function () {
    return`${this.first} ${this.last}`
  } )

  personSchema.pre('save', async function()  {
    console.log('About to save')
  })

  personSchema.post('save', async function() {
    console.log('JUST SAVED')
  })

  const Person = mongoose.model('Person', personSchema); 