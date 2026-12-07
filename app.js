const express = require('express');
const app = express();


//define midddleware
app.use(express.json());





//define routes
app.get('/', (req, res) => {
    res.send('Hello Naya, Welcome!');
});

app.get('/api/data', (req, res) => {
    const data ={
        message: 'This is some data from the server',
        timestamp: new Date()
    };
    res.json(data);
});
    
//define your data storage 
const products = [];
let nextProductId = 1;

//create a product


  app.post('/api/products', (req, res) => {
    const { name, price, description, size, color, quantity } = req.body;

    if (!name || !price) {
        return res.status(400).json({ error: 'Name and price are required' });
    }
     else{

     
    const newProduct = { id: nextProductId++, name, price, description, size, color, quantity };

    products.push(newProduct);

    res.status(201).json(newProduct);
     }
});

//get all products
app.get('/api/products', (req, res) => {
    res.json(products);
});

// get one product by ID
app.get('/api/products/:id', (req, res) => {
    const productId = Number(req.params.id);
    const product = products.find((product) => product.id === productId);

    if (!Number.isInteger(productId) || !product) {
        return res.status(404).json({ error: 'Product not found' });
    }

    res.json(product);
});

// update a product
app.put('/api/products/:id', (req, res) => {
    const productId = Number(req.params.id);
    const productIndex = products.findIndex((product) => product.id === productId);

    if (!Number.isInteger(productId) || productIndex === -1) {
        return res.status(404).json({ error: 'Product not found' });
    }

    const { name, price, description, size, color, quantity } = req.body;

    if (!name || price === undefined) {
        return res.status(400).json({ error: 'Name and price are required' });
    }

    const updatedProduct = { id: productId, name, price, description, size, color, quantity };
    products[productIndex] = updatedProduct;

    res.json(updatedProduct);
});

// delete a product
app.delete('/api/products/:id', (req, res) => {
    const productId = Number(req.params.id);
    const productIndex = products.findIndex((product) => product.id === productId);

    if (!Number.isInteger(productId) || productIndex === -1) {
        return res.status(404).json({ error: 'Product not found' });
    }

    const deletedProduct = products.splice(productIndex, 1)[0];
    res.json({ message: 'Product deleted successfully', product: deletedProduct });
});

// handle malformed JSON request bodies
app.use((err, req, res, next) => {
    if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
        return res.status(400).json({ error: 'Invalid JSON format' });
    }

    next(err);
});

//define port
const PORT =  3000;

app.listen(PORT, () => {
   console.log(`Server is running on port ${PORT}`);
});