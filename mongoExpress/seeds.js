const Product = require('./product'); 

const mongoose = require('mongoose');

mongoose.connect('mongodb://127.0.0.1:27017/farmDB')
  .then(() => console.log("✅ MongoDB connection successful!"))
  .catch(err => console.error("❌ MongoDB connection failed:", err));


// const p = new Product({
//     name: 'Agwalima',
//     price: '2.88',
//     category: 'fruit'
// })

// p.save().then(p => {
//     console.log('P saved')
// })
// .catch(e => {
//     console.log(e)
// })

const seedProducts = [
    {
        name: 'Pineapple',
        price: 50,
        category: 'fruit'
    },
    {
        name: 'Lettuce',
        price: 2,
        category: 'vegetable'
    },
    {
        name: 'milk',
        price: 5,
        category: 'diary'
    },
    {
        name: 'cheese',
        price: 5,
        category: 'diary'
    },
    {
        name: 'Tomato',
        price: 3.3,
        category: 'vegetable'
    },
    {
        name: 'apple',
        price: 10,
        category: 'fruit'
    },
    {
        name: 'Mango',
        price: 8,
        category: 'fru it'
    },
    {
        name: 'nono',
        price: 19,
        category: 'diary'
    },
    {
        name: 'ugwu',
        price: 10,
        category: 'vegetable'
    },
    {
        name: 'Onion',
        price: 4.5,
        category: 'vegetable'
    }

]

Product.insertMany(seedProducts)
.then(res => {
    console.log(res)
})
.catch(e => {
    console.log(e)
})