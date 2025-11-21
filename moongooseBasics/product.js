const mongoose = require('mongoose');

mongoose.connect('mongodb://127.0.0.1:27017/shodDB')
  .then(() => console.log("✅ MongoDB connection successful!"))
  .catch(err => console.error("❌ MongoDB connection failed:", err));
  
const productSchema = new mongoose.Schema({
    name: {
        type: String.toLowerCase(),
        requird: true,
        maxlength: 20
    },
    price: {
        type: Number,
        required: true,
        min: 0
    },
    onSale: {
        type: Boolean,
        default: false
    },
    categories: [String],
    qty: {
        online: {
            type: Number,
            default: 0
        },
        inStore: {
            type: Number,
            default: 0
        }
    }
})

const Product = mongoose.model('Product',productSchema);

const bike = new Product({ name: 'Mountain Bike', price: 50, categories: ['Cycling','Safety']})
bike.save()
.then(data => {
    console.log('It worked') 
    console.log(data);
})  
.catch(err => {
    console.log('Oh no error')
    console.log(err)
})
