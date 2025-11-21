const express = require('express');
const app = express();
const path = require('path');
const Product = require('./product')
const mongoose = require('mongoose');
const methodOverrride = require('method-override')

mongoose.connect('mongodb://127.0.0.1:27017/farmDB')
  .then(() => console.log("✅ MongoDB connection successful!"))
  .catch(err => console.error("❌ MongoDB connection failed:", err));



app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');
app.use(express.urlencoded({extended: true}))
app.use(methodOverrride('_method'))


const categories = ['fruit','vegetables', 'diary'];
 
app.get('/products', async (req, res) => {
    const { category } = req.query;
    if(category) {
      const products = await Product.find({ category })
      res.render('products/index', { products, category })
    } else {
    const products = await Product.find({})
    res.render('products/index', { products, category:'All' });
    }
});

app.get('/products/new', (req,res) => {
  res.render('products/new', {categories})
} )

app.post('/products', async (req,res) => {
   const newProduct = new Product(req.body);
   await newProduct.save();
   console.log(newProduct)
   res.redirect(`/products/${newProduct._id}`)
})

app.get('/products/:id', async(req, res) => {
  const { id } = req.params;
  const product = await Product.findById(id)
  console.log(product)
  res.render('products/show', { product })
})

app.get('/products/:id/edit', async (req, res) => {
   const { id } = req.params;
   const product = await Product.findById(id);
   res.render('products/edit', { product, categories } )
})

app.put('/products/:id', async (req, res) => {
  const { id } = req.params;
  const product = await Product.findByIdAndUpdate(id, req.body, { runValidators: true });
  res.redirect(`/products/${product._id}`);
})

app.delete('/products/:id', async (req, res) => {
  const { id } = req.params;
  const deletedProduct = await Product.findByIdAndDelete(id)
  res.redirect=('/products');
})

app.listen(3000, () => {
  console.log('App is listening on port 3000'); // 🟢 Fixed “istening” → “listening”
});
